// Parent app: a parent's phone links to each child's phone with a one-time code.
// Both sides send chore events (see fold.js) and get back what they haven't seen.
// Stored: random ids, hashed tokens, the events, and a small snapshot of the child's
// maths progress (amounts and counts only). Names of the children stay on the phones.

import HB from '../../fold.js';
import { sendPush } from './push.js';
import { localNow } from './util.js';

const ID = /^[A-Za-z0-9_-]{22,64}$/;
const MAX_KIDS = 20, MAX_PARENTS = 10, MAX_EVENTS = 200, CODE_MIN = 15;
const money = c => '$' + (c / 100).toFixed(2);

async function hash(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// Checks id + token. A new id is registered on first use.
async function auth(env, table, id, tok, max) {
  if (typeof id !== 'string' || !ID.test(id) || typeof tok !== 'string' || !ID.test(tok)) return 'bad id';
  const h = await hash(tok);
  const row = await env.DB.prepare(`SELECT tok FROM ${table} WHERE id = ?`).bind(id).first();
  if (row) return row.tok === h ? null : 'bad token';
  const { n } = await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first();
  if (n >= max) return 'full';
  await env.DB.prepare(`INSERT INTO ${table} (id, tok, updated) VALUES (?, ?, ?)`).bind(id, h, Date.now()).run();
  return null;
}

// Saves new events for one child. Returns the ones that were new.
async function addEvents(env, kid, list) {
  if (!Array.isArray(list) || !list.length) return [];
  const evs = list.slice(0, MAX_EVENTS).map(HB.clean).filter(Boolean);
  if (!evs.length) return [];
  const res = await env.DB.batch(evs.map(e => env.DB.prepare('INSERT OR IGNORE INTO events (kid, i, body) VALUES (?, ?, ?)').bind(kid, e.i, JSON.stringify(e))));
  return evs.filter((e, n) => res[n].meta.changes > 0);
}

async function eventsSince(env, kid, since) {
  const { results } = await env.DB.prepare('SELECT seq, body FROM events WHERE kid = ? AND seq > ? ORDER BY seq').bind(kid, +since || 0).all();
  const seq = results.length ? results[results.length - 1].seq : +since || 0;
  return { seq, ev: results.map(r => JSON.parse(r.body)) };
}

async function folded(env, kid) {
  const { results } = await env.DB.prepare('SELECT body FROM events WHERE kid = ?').bind(kid).all();
  return HB.fold(results.map(r => JSON.parse(r.body)));
}

// Keeps the child's reminder schedule in step with chores the parent changed.
async function refreshReminders(env, kid, f) {
  const d = await env.DB.prepare('SELECT tz FROM devices WHERE id = ?').bind(kid).first();
  if (!d) return;
  const today = localNow(d.tz).date;
  const chores = f.chores.filter(c => c.time && c.days.length).map(({ id, name, amt, days, time }) => ({ id, name, amt, days, time }));
  await env.DB.prepare('UPDATE devices SET chores = ?, done = ? WHERE id = ?').bind(JSON.stringify(chores), JSON.stringify({ [today]: Object.keys(f.clog[today] || {}) }), kid).run();
}

async function pushTo(env, row, payload, table) {
  if (!row || !row.sub) return;
  const res = await sendPush(JSON.parse(row.sub), payload, env);
  if (res.status === 404 || res.status === 410) await env.DB.prepare(`UPDATE ${table} SET sub = NULL WHERE id = ?`).bind(row.id).run().catch(() => {});
}

async function afterChange(env, kid, fresh, by) {
  const shared = fresh.filter(e => e.k !== 'po');
  if (!fresh.length) return;
  const f = await folded(env, kid);
  if (shared.length) await refreshReminders(env, kid, f);
  const name = id => (f.chores.find(c => c.id === id) || {}).name || 'A chore';
  if (by === 'kid') {
    const ticks = fresh.filter(e => e.k === 'tk' && f.clog[e.d] && f.clog[e.d][e.id] && f.clog[e.d][e.id].s === 'w');
    if (!ticks.length) return;
    const { results } = await env.DB.prepare('SELECT p.id, p.sub FROM parents p JOIN links l ON l.parent = p.id WHERE l.kid = ?').bind(kid).all();
    const amt = ticks.reduce((a, e) => a + ((f.chores.find(c => c.id === e.id) || {}).amt || 0), 0);
    const body = ticks.map(e => name(e.id)).join(', ') + (amt ? ' · ' + money(amt) : '');
    for (const p of results) await pushTo(env, { id: p.id, sub: p.sub }, { title: 'Chore ticked off', body, kid, tag: 'tick-' + kid }, 'parents').catch(() => {});
  } else {
    const paid = fresh.filter(e => e.k === 'ap'), po = fresh.filter(e => e.k === 'po');
    if (!paid.length && !po.length) return;
    const d = await env.DB.prepare('SELECT id, sub FROM devices WHERE id = ?').bind(kid).first();
    if (!d) return;
    const total = paid.reduce((a, e) => a + e.a, 0);
    const msg = paid.length ? { title: `Chore${paid.length > 1 ? 's' : ''} approved · +${money(total)}`, body: paid.map(e => name(e.id)).join(', '), tag: 'paid' }
      : { title: 'Payday!', body: `You've been paid ${money(po.reduce((a, e) => a + e.a, 0))}.`, tag: 'paid' };
    const res = await sendPush(JSON.parse(d.sub), msg, env).catch(() => null);
    if (res && (res.status === 404 || res.status === 410)) await env.DB.prepare('DELETE FROM devices WHERE id = ?').bind(kid).run();
  }
}

const cleanSnap = s => {
  if (!s || typeof s !== 'object') return {};
  const n = x => (Number.isFinite(+x) ? Math.round(+x) : 0), str = (x, m) => String(x ?? '').slice(0, m);
  const tid = x => typeof x === 'string' && /^[a-z0-9.]{1,16}$/.test(x);
  const o = { base: n(s.base), mathsNet: n(s.mathsNet), grade: n(s.grade), todayE: n(s.todayE), todayR: n(s.todayR), todayT: n(s.todayT), acc7: s.acc7 === null ? null : n(s.acc7), flags7: n(s.flags7), streak: n(s.streak), best: n(s.best), reminders: ['on', 'off', 'blocked'].includes(s.reminders) ? s.reminders : 'off', stT: n(s.stT), at: Date.now() };
  if (s.stats && typeof s.stats === 'object') { o.stats = {}; for (const [k, v] of Object.entries(s.stats).slice(0, 120)) if (tid(k) && v) o.stats[k] = { r: n(v.r), t: n(v.t) }; }
  if (Array.isArray(s.flags)) o.flags = s.flags.slice(-20).filter(f => f && ['left', 'away', 'fast', 'slow', 'copy'].includes(f.k)).map(f => ({ t: n(f.t), k: f.k, topic: str(f.topic, 40), s: n(f.s), ok: !!f.ok }));
  if (Array.isArray(s.checks)) o.checks = s.checks.slice(-5).filter(Boolean).map(c => ({ t: n(c.t), r: n(c.r), n: n(c.n), app: c.app === null ? null : n(c.app), left: n(c.left) }));
  if (Array.isArray(s.days)) o.days = s.days.slice(-7).filter(d => d && /^\d{4}-\d{2}-\d{2}$/.test(d.k)).map(d => ({ k: d.k, e: n(d.e), r: n(d.r), t: n(d.t) }));
  if (s.cfg && typeof s.cfg === 'object') {
    const c = s.cfg;
    o.cfg = { reward: n(c.reward), penalty: n(c.penalty), cap: n(c.cap), ons: {} };
    if (c.ons && typeof c.ons === 'object') for (const [sj, ids] of Object.entries(c.ons).slice(0, 8)) if (/^[a-z]{2,12}$/.test(sj)) o.cfg.ons[sj] = Array.isArray(ids) ? ids.filter(tid).slice(0, 40) : null;
  }
  return o;
};

export async function family(path, b, env) {
  if (path === '/kid/sync') {
    const err = await auth(env, 'kids', b.id, b.tok, MAX_KIDS);
    if (err) return [{ error: err }, err === 'full' ? 403 : 401];
    const fresh = await addEvents(env, b.id, b.ev);
    await env.DB.prepare('UPDATE kids SET snap = ?, updated = ? WHERE id = ?').bind(JSON.stringify(cleanSnap(b.snap)), Date.now(), b.id).run();
    await afterChange(env, b.id, fresh, 'kid');
    const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM links WHERE kid = ?').bind(b.id).first();
    return [{ ok: true, parents: n, ...(await eventsSince(env, b.id, b.since)) }];
  }
  if (path === '/kid/link') {
    const err = await auth(env, 'kids', b.id, b.tok, MAX_KIDS);
    if (err) return [{ error: err }, 401];
    const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(8));
    const code = [...r].map(x => A[x % A.length]).join('');
    await env.DB.prepare('DELETE FROM codes WHERE kid = ? OR exp < ?').bind(b.id, Date.now()).run();
    await env.DB.prepare('INSERT INTO codes (code, kid, exp) VALUES (?, ?, ?)').bind(code, b.id, Date.now() + CODE_MIN * 60000).run();
    return [{ code, minutes: CODE_MIN }];
  }
  if (path === '/parent/link') {
    const err = await auth(env, 'parents', b.id, b.tok, MAX_PARENTS);
    if (err) return [{ error: err }, 401];
    const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const row = await env.DB.prepare('SELECT kid FROM codes WHERE code = ? AND exp > ?').bind(code, Date.now()).first();
    if (!row) return [{ error: 'That code is wrong or has run out. Make a new one on the child\'s phone.' }, 404];
    await env.DB.batch([
      env.DB.prepare('INSERT OR IGNORE INTO links (parent, kid) VALUES (?, ?)').bind(b.id, row.kid),
      env.DB.prepare('DELETE FROM codes WHERE code = ?').bind(code),
    ]);
    return [{ kid: row.kid }];
  }
  if (path === '/parent/unlink') {
    const err = await auth(env, 'parents', b.id, b.tok, MAX_PARENTS);
    if (err) return [{ error: err }, 401];
    await env.DB.prepare('DELETE FROM links WHERE parent = ? AND kid = ?').bind(b.id, String(b.kid)).run();
    return [{ ok: true }];
  }
  if (path === '/parent/sync') {
    const err = await auth(env, 'parents', b.id, b.tok, MAX_PARENTS);
    if (err) return [{ error: err }, 401];
    if (b.sub === null) await env.DB.prepare('UPDATE parents SET sub = NULL WHERE id = ?').bind(b.id).run();
    else if (b.sub && typeof b.sub.endpoint === 'string' && b.sub.keys && /^https:\/\/[^/]*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//.test(b.sub.endpoint))
      await env.DB.prepare('UPDATE parents SET sub = ? WHERE id = ?').bind(JSON.stringify({ endpoint: b.sub.endpoint, keys: { p256dh: String(b.sub.keys.p256dh), auth: String(b.sub.keys.auth) } }), b.id).run();
    const { results } = await env.DB.prepare('SELECT k.id, k.snap FROM links l JOIN kids k ON k.id = l.kid WHERE l.parent = ?').bind(b.id).all();
    const mine = new Map(results.map(r => [r.id, r]));
    const kids = [];
    for (const k of (Array.isArray(b.kids) ? b.kids : []).slice(0, MAX_KIDS)) {
      const row = mine.get(k && k.id);
      if (!row) { kids.push({ id: k && k.id, gone: true }); continue; }
      const fresh = await addEvents(env, row.id, k.ev);
      await afterChange(env, row.id, fresh, 'parent');
      kids.push({ id: row.id, snap: JSON.parse(row.snap || '{}'), ...(await eventsSince(env, row.id, k.since)) });
    }
    return [{ ok: true, kids }];
  }
  return null;
}
