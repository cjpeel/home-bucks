// Home Bucks shared history: chores, ticks, approvals and payouts are a list of events
// that every phone (and the server) folds the same way, so phones can work offline and merge later.
// Event: {i: id, t: time (ms), k: kind, ...}
//   cs {c: chore}      chore added or changed     cd {id}        chore deleted
//   tk {d: date, id}   child ticked a chore       ut {d, id}     child unticked it
//   ap {d, id, a}      parent paid a (cents)      rj {d, id}     parent sent it back
//   po {a}             parent paid out a (cents)
(function (root) {
  const KINDS = ['cs', 'cd', 'tk', 'ut', 'ap', 'rj', 'po'];
  function fold(events) {
    const ev = events.slice().sort((a, b) => a.t - b.t || (a.i < b.i ? -1 : a.i > b.i ? 1 : 0));
    const chores = new Map(), clog = {}, payouts = [];
    let choreEarned = 0, paid = 0;
    for (const e of ev) {
      if (e.k === 'cs' && e.c && e.c.id) chores.set(e.c.id, Object.assign({}, chores.get(e.c.id), e.c));
      else if (e.k === 'cd') chores.delete(e.id);
      else if (e.k === 'tk') { const m = (clog[e.d] = clog[e.d] || {}); if (!m[e.id]) m[e.id] = { s: 'w', t: e.t }; }
      else if (e.k === 'ut' || e.k === 'rj') { const m = clog[e.d]; if (m && m[e.id] && m[e.id].s === 'w') delete m[e.id]; }
      else if (e.k === 'ap') { const m = clog[e.d]; if (m && m[e.id] && m[e.id].s === 'w') { m[e.id] = { s: 'p', t: m[e.id].t, c: e.a, at: e.t }; choreEarned += e.a; } }
      else if (e.k === 'po') { payouts.push({ t: e.t, c: e.a }); paid += e.a; }
    }
    return { chores: [...chores.values()], clog, payouts, choreEarned, paid };
  }
  // Checks one event from a phone. Returns a clean copy, or null.
  function clean(e) {
    if (!e || typeof e !== 'object' || !KINDS.includes(e.k) || typeof e.i !== 'string' || !/^[A-Za-z0-9_-]{6,32}$/.test(e.i)) return null;
    const t = +e.t;
    if (!Number.isFinite(t) || t < 1.7e12 || t > Date.now() + 864e5) return null;
    const cents = a => Number.isInteger(a) && a >= 0 && a <= 100000;
    const id = x => typeof x === 'string' && /^[a-z0-9]{1,16}$/.test(x);
    const date = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x);
    const o = { i: e.i, t, k: e.k };
    if (e.k === 'cs') {
      const c = e.c;
      if (!c || !id(c.id) || typeof c.name !== 'string' || !cents(c.amt) || !Array.isArray(c.days) || !c.days.every(d => Number.isInteger(d) && d >= 0 && d <= 6)) return null;
      if (c.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(c.time)) return null;
      o.c = { id: c.id, name: c.name.slice(0, 40), amt: c.amt, days: [...new Set(c.days)].sort(), time: c.time || '', made: Number.isFinite(+c.made) ? +c.made : t };
    } else if (e.k === 'cd') { if (!id(e.id)) return null; o.id = e.id; }
    else if (e.k === 'po') { if (!cents(e.a) || !e.a) return null; o.a = e.a; }
    else {
      if (!date(e.d) || !id(e.id)) return null;
      o.d = e.d; o.id = e.id;
      if (e.k === 'ap') { if (!cents(e.a)) return null; o.a = e.a; }
    }
    return o;
  }
  const HB = { fold, clean, KINDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = HB;
  else root.HB = HB;
})(typeof self !== 'undefined' ? self : this);
