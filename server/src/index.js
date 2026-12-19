// Home Bucks reminder server (Cloudflare Worker + D1).
// Phones send their chore schedule and a push subscription to /sync.
// Every minute the cron checks each phone's local time and sends a web push
// for chores that are due and not ticked off yet, then a nudge an hour later.
// Stored per phone: a random id, the push address, time zone, chore names,
// days, times and amounts, and which chores were ticked today. No names of people.

import { sendPush } from './push.js';
import { localNow } from './util.js';
import { family } from './family.js';
export { localNow };

const PUSH_HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const MAX_DEVICES = 20, MAX_CHORES = 40, NUDGE_AFTER = 60;

export default {
  async fetch(req, env, ctx) {
    // Temporary diagnostics while sorting out linking: time, method, path, browser type, origin. No bodies.
    const path0 = new URL(req.url).pathname, ua = (req.headers.get('User-Agent') || '').slice(0, 120), og = req.headers.get('Origin') || '';
    ctx.waitUntil(env.DB.prepare('INSERT INTO hits (t, m, p, ua, o) VALUES (?, ?, ?, ?, ?)').bind(Date.now(), req.method, path0, ua, og).run().catch(() => {}));
    const cors = {
      'Access-Control-Allow-Origin': env.ORIGIN,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    };
    const out = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const path = new URL(req.url).pathname;
    if (req.method === 'GET' && path === '/') return new Response('<!DOCTYPE html><meta name="viewport" content="width=device-width"><body style="font:20px system-ui;padding:24px;background:#0b3d2e;color:#fff"><h1 style="color:#ffc531">Home Bucks server is working</h1><p>If you can read this on a child\'s phone, the phone can reach the server.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    const fam = ['/kid/sync', '/kid/link', '/parent/link', '/parent/unlink', '/parent/sync'].includes(path);
    if (req.method !== 'POST' || !(fam || ['/sync', '/test'].includes(path))) return out({ error: 'not found' }, 404);
    if (+(req.headers.get('Content-Length') || 0) > 200000) return out({ error: 'too big' }, 413);
    let b;
    try { b = await req.json(); } catch { return out({ error: 'bad json' }, 400); }
    if (!b || typeof b !== 'object') return out({ error: 'bad json' }, 400);
    if (fam) { const [body, status] = await family(path, b, env); return out(body, status || 200); }
    if (!b || typeof b.id !== 'string' || !/^[A-Za-z0-9_-]{22,64}$/.test(b.id)) return out({ error: 'bad id' }, 400);

    if (path === '/test') {
      const d = await env.DB.prepare('SELECT sub FROM devices WHERE id = ?').bind(b.id).first();
      if (!d) return out({ error: 'not registered' }, 404);
      const r = await sendPush(JSON.parse(d.sub), { title: 'Reminders are on', body: "You'll get a reminder when a chore is due.", tag: 'test' }, env);
      if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM devices WHERE id = ?').bind(b.id).run();
      return out({ ok: r.ok, status: r.status }, r.ok ? 200 : 502);
    }

    if (b.off) {
      await env.DB.prepare('DELETE FROM devices WHERE id = ?').bind(b.id).run();
      return out({ ok: true });
    }
    const v = clean(b, env);
    if (typeof v === 'string') return out({ error: v }, 400);
    const known = await env.DB.prepare('SELECT 1 FROM devices WHERE id = ?').bind(b.id).first();
    if (!known) {
      const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM devices').first();
      if (n >= MAX_DEVICES) return out({ error: 'full' }, 403);
    }
    await env.DB.prepare(
      `INSERT INTO devices (id, sub, tz, nudge, chores, done, sent, updated) VALUES (?1, ?2, ?3, ?4, ?5, ?6, '{}', ?7)
       ON CONFLICT(id) DO UPDATE SET sub = ?2, tz = ?3, nudge = ?4, chores = ?5, done = ?6, updated = ?7`
    ).bind(b.id, JSON.stringify(v.sub), v.tz, v.nudge ? 1 : 0, JSON.stringify(v.chores), JSON.stringify(v.done), Date.now()).run();
    return out({ ok: true });
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(remind(env));
  },
};

function clean(b, env) {
  const s = b.sub;
  if (!s || typeof s.endpoint !== 'string' || !s.keys || typeof s.keys.p256dh !== 'string' || typeof s.keys.auth !== 'string') return 'bad subscription';
  let host;
  const test = u => env.TEST_PUSH_HOST && u.hostname === env.TEST_PUSH_HOST;
  try { const u = new URL(s.endpoint); if (u.protocol !== 'https:' && !test(u)) return 'bad endpoint'; host = u.hostname; if (!PUSH_HOSTS.test(host) && !test(u)) return 'unknown push service'; } catch { return 'bad endpoint'; }
  try { new Intl.DateTimeFormat('en', { timeZone: b.tz }); } catch { return 'bad time zone'; }
  if (!Array.isArray(b.chores) || b.chores.length > MAX_CHORES) return 'bad chores';
  const chores = [];
  for (const c of b.chores) {
    if (!c || typeof c.id !== 'string' || !/^[a-z0-9]{1,16}$/.test(c.id)) return 'bad chore id';
    if (typeof c.time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(c.time)) return 'bad time';
    if (!Array.isArray(c.days) || !c.days.every(d => Number.isInteger(d) && d >= 0 && d <= 6)) return 'bad days';
    chores.push({ id: c.id, name: String(c.name || 'Chore').slice(0, 40), amt: Math.max(0, Math.min(100000, Math.round(+c.amt || 0))), days: [...new Set(c.days)], time: c.time });
  }
  const done = {};
  if (b.done && typeof b.done === 'object') {
    for (const [k, ids] of Object.entries(b.done).slice(0, 3)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(ids)) done[k] = ids.filter(x => typeof x === 'string').slice(0, MAX_CHORES);
    }
  }
  return { sub: { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } }, tz: b.tz, nudge: b.nudge !== false, chores, done };
}

const money = c => '$' + (c / 100).toFixed(2);
const list = cs => cs.map(c => c.name).join(', ');

// Works out what to send for one phone. Returns { first, nudge, sent }.
export function due(d, now) {
  const chores = JSON.parse(d.chores || '[]'), done = new Set((JSON.parse(d.done || '{}')[now.date]) || []);
  const old = JSON.parse(d.sent || '{}'), s = { ...(old[now.date] || {}) };
  const first = [], nudge = [];
  for (const c of chores) {
    if (!c.days.includes(now.dow) || done.has(c.id)) continue;
    const [h, m] = c.time.split(':').map(Number), t = h * 60 + m;
    if (!s[c.id] && now.min >= t && now.min < t + NUDGE_AFTER) { first.push(c); s[c.id] = 1; }
    else if (s[c.id] === 1 && d.nudge && now.min >= t + NUDGE_AFTER && now.min < t + 3 * NUDGE_AFTER) { nudge.push(c); s[c.id] = 2; }
  }
  return { first, nudge, sent: { [now.date]: s } };
}

export function messages({ first, nudge }) {
  const m = [];
  const pay = cs => { const t = cs.reduce((a, c) => a + c.amt, 0); return t ? ` · earns ${money(t)}` : ''; };
  if (first.length) m.push({ title: first.length === 1 ? `Time to: ${first[0].name}` : 'Chore time', body: (first.length === 1 ? 'Tick it off in Home Bucks when it\'s done' : list(first)) + pay(first), tag: 'chores' });
  if (nudge.length) m.push({ title: 'Still to do', body: list(nudge) + pay(nudge), tag: 'chores' });
  return m;
}

async function remind(env) {
  const { results } = await env.DB.prepare('SELECT * FROM devices').all();
  for (const d of results) {
    try {
      const now = localNow(d.tz), r = due(d, now);
      if (!r.first.length && !r.nudge.length) continue;
      let gone = false, failed = false;
      for (const msg of messages(r)) {
        const res = await sendPush(JSON.parse(d.sub), msg, env);
        if (res.status === 404 || res.status === 410) gone = true;
        else if (!res.ok) { failed = true; console.log('push failed', res.status, (await res.text().catch(() => '')).slice(0, 200)); }
      }
      // A failed send is tried again next minute, while the chore is still in its window.
      if (gone) await env.DB.prepare('DELETE FROM devices WHERE id = ?').bind(d.id).run();
      else if (!failed) await env.DB.prepare('UPDATE devices SET sent = ? WHERE id = ?').bind(JSON.stringify(r.sent), d.id).run();
    } catch (e) {
      console.log('device failed', e && e.message);
    }
  }
}
