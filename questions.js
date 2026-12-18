// Math Bucks question generators.
// Grade 7 follows IB MYP Year 2, Grade 9 follows IB MYP Year 4.
// Every generator returns a fresh random question:
//   number answer:   {type:'num', q, answer, tol, sol, fig?, calc?}
//   multiple choice: {type:'mc',  q, options:[html], correct:index, sol}
// q, options and sol are HTML built here (never from user input).
(function (root) {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const nz = (a, b) => { let x; do x = ri(a, b); while (x === 0); return x; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = n => String(+(+n).toFixed(6)).replace('-', '−');
  const neg = fmt;
  const par = n => (n < 0 ? '(' + fmt(n) + ')' : fmt(n));
  const money = x => '$' + x.toFixed(2);
  const r1 = x => Math.round(x * 10) / 10;
  const r2 = x => Math.round(x * 100) / 100;
  const sup = p => '<sup>' + fmt(p) + '</sup>';
  // simplified fraction as stacked HTML
  const fr = (n, d) => {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return fmt(n);
    return (n < 0 ? '−' : '') + `<span class="fr"><span>${Math.abs(n)}</span><span>${d}</span></span>`;
  };
  // terms [[coef,'x'],[coef,'']] -> "3x − 2"
  const ex = ts => {
    let s = '';
    for (const [c, v] of ts) {
      if (!c) continue;
      const a = Math.abs(c), co = (a === 1 && v) ? '' : fmt(a);
      s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + co + v;
    }
    return s || '0';
  };
  const x2 = 'x<sup>2</sup>';
  const quad = (a, b, c) => ex([[a, x2], [b, 'x'], [c, '']]);
  const bin = a => '(x ' + (a < 0 ? '− ' + -a : '+ ' + a) + ')';

  const FRAC = 'Give your answer as a fraction, like 3/4.';
  const DP1 = 'Round to 1 decimal place.';
  const num = (q, answer, o = {}) => ({ type: 'num', q, answer, tol: o.tol ?? 1e-6, sol: o.sol || '', fig: o.fig, calc: !!o.calc });
  const frac = (q, n, d, sol) => num(q + `<small>${FRAC}</small>`, n / d, { tol: 0.005, sol: sol || `= ${fr(n, d)}` });
  const dp1 = (q, exact, sol, fig) => num(q + `<small>${DP1}</small>`, exact, { tol: 0.06, sol, fig, calc: true });
  const mc = (q, right, wrongs, sol) => {
    const opts = [right];
    for (const w of wrongs) if (w && !opts.includes(w)) opts.push(w);
    const o = shuffle(opts.slice(0, 4));
    return { type: 'mc', q, options: o, correct: o.indexOf(right), sol };
  };

  // Right-angled triangle figure. A bottom-left (angle), B bottom-right (right angle), C top-right.
  const tri = (adj, opp, hyp, ang) => `<svg class="fig" viewBox="0 0 280 180" role="img" aria-label="Right-angled triangle">
<path d="M30 150 L220 150 L220 30 Z" class="shape"/><path d="M206 150 V136 H220" class="tick"/>
${ang ? '<path d="M62 150 A32 32 0 0 0 57 133" class="tick"/>' : ''}
<text x="125" y="172" text-anchor="middle">${adj || ''}</text>
<text x="230" y="95">${opp || ''}</text>
<text x="112" y="80" text-anchor="end">${hyp || ''}</text>
${ang ? `<text x="70" y="143">${ang}</text>` : ''}
<text x="276" y="176" text-anchor="end" class="nts">Not to scale</text></svg>`;

  const table = (h, rows) => `<table class="qt"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

  // ---------------- Grade 7 (MYP 2) ----------------
  const g7 = [
    { id: 'int', name: 'Negative numbers', gen() {
      const k = ri(0, 3);
      if (k === 0) { const a = nz(-20, 20), b = nz(-20, 20); return num(`${neg(a)} + ${par(b)}`, a + b, { sol: b < 0 ? `Adding a negative is the same as subtracting: ${neg(a)} − ${-b} = ${neg(a + b)}` : `${neg(a)} + ${b} = ${neg(a + b)}` }); }
      if (k === 1) { const a = nz(-20, 20), b = nz(-20, 20); return num(`${neg(a)} − ${par(b)}`, a - b, { sol: b < 0 ? `Subtracting a negative is adding: ${neg(a)} + ${-b} = ${neg(a - b)}` : `${neg(a)} − ${b} = ${neg(a - b)}` }); }
      if (k === 2) { const a = nz(-12, 12), b = nz(-12, 12); return num(`${par(a)} × ${par(b)}`, a * b, { sol: `${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a * b)}. ${(a < 0) === (b < 0) ? 'Same signs give a positive.' : 'Different signs give a negative.'} Answer ${neg(a * b)}` }); }
      const b = nz(-12, 12), c = nz(-12, 12), a = b * c;
      return num(`${neg(a)} ÷ ${par(b)}`, c, { sol: `${Math.abs(a)} ÷ ${Math.abs(b)} = ${Math.abs(c)}. ${(a < 0) === (b < 0) ? 'Same signs give a positive.' : 'Different signs give a negative.'} Answer ${neg(c)}` });
    } },
    { id: 'bodmas', name: 'Order of operations', gen() {
      const k = ri(0, 3);
      if (k === 0) { const a = ri(2, 20), b = ri(2, 9), c = ri(2, 9); return num(`${a} + ${b} × ${c}`, a + b * c, { sol: `Multiply first: ${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${a + b * c}` }); }
      if (k === 1) { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6), d = ri(1, 20); return num(`(${a} + ${b}) × ${c} − ${d}`, (a + b) * c - d, { sol: `Brackets first: ${a + b}. Then ${a + b} × ${c} = ${(a + b) * c}, minus ${d} = ${neg((a + b) * c - d)}` }); }
      if (k === 2) { const a = ri(1, 30), b = ri(2, 6), c = ri(2, 5); return num(`${a} + ${b}${sup(2)} × ${c}`, a + b * b * c, { sol: `Powers first: ${b}² = ${b * b}. Then × ${c} = ${b * b * c}, plus ${a} = ${a + b * b * c}` }); }
      const a = ri(2, 9), b = ri(2, 9), d = ri(2, 9), m = ri(2, 9), c = d * m;
      return num(`${a} × ${b} − ${c} ÷ ${d}`, a * b - m, { sol: `${a} × ${b} = ${a * b} and ${c} ÷ ${d} = ${m}, so ${a * b} − ${m} = ${neg(a * b - m)}` });
    } },
    { id: 'frac', name: 'Fractions', gen() {
      const D = [2, 3, 4, 5, 6, 8, 10, 12], k = ri(0, 4);
      let b = pick(D), d = pick(D), a = ri(1, b - 1), c = ri(1, d - 1);
      { const g = gcd(a, b), h = gcd(c, d); a /= g; b /= g; c /= h; d /= h; } // show and explain in lowest terms
      if (k === 0) return frac(`${fr(a, b)} + ${fr(c, d)}`, a * d + c * b, b * d, `Common denominator ${b * d / gcd(b, d)}: ${fr(a * d + c * b, b * d)}`);
      if (k === 1) { if (a / b < c / d) [a, b, c, d] = [c, d, a, b]; if (a * d === c * b) { a = b; } return frac(`${fr(a, b)} − ${fr(c, d)}`, a * d - c * b, b * d, `Use a common denominator, then subtract the numerators: ${fr(a * d - c * b, b * d)}`); }
      if (k === 2) return frac(`${fr(a, b)} × ${fr(c, d)}`, a * c, b * d, `Multiply tops and bottoms: ${a * c}/${b * d} = ${fr(a * c, b * d)}`);
      if (k === 3) return frac(`${fr(a, b)} ÷ ${fr(c, d)}`, a * d, b * c, `Flip the second fraction and multiply: ${fr(a, b)} × ${fr(d, c)} = ${fr(a * d, b * c)}`);
      const n = b * ri(2, 12);
      return num(`What is ${fr(a, b)} of ${n}?`, a * n / b, { sol: `${n} ÷ ${b} = ${n / b}, then × ${a} = ${a * n / b}` });
    } },
    { id: 'pct', name: 'Decimals and percentages', gen() {
      const k = ri(0, 4);
      if (k === 0) { const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), n = ri(2, 40) * 4; return num(`What is ${p}% of ${n}?`, p * n / 100, { tol: 0.005, sol: `${p}% = ${p / 100}, and ${p / 100} × ${n} = ${fmt(p * n / 100)}` }); }
      if (k === 1) { const P = ri(4, 40) * 5, x = pick([10, 15, 20, 25, 30, 40, 50]), s = P * (100 - x) / 100; return num(`A jacket costs ${money(P)}. It is ${x}% off. What is the sale price in dollars?`, s, { tol: 0.005, sol: `${x}% of ${P} = ${fmt(P * x / 100)}. ${P} − ${fmt(P * x / 100)} = ${money(s)}` }); }
      if (k === 2) { let b = pick([2, 4, 5, 10, 20, 25, 50]), a = ri(1, b - 1); { const g = gcd(a, b); a /= g; b /= g; } return num(`Write ${fr(a, b)} as a percentage.`, 100 * a / b, { tol: 0.005, sol: `${a} ÷ ${b} = ${fmt(a / b)}, × 100 = ${fmt(100 * a / b)}%` }); }
      if (k === 3) { const A = ri(2, 9), B = ri(2, 95); return num(`${fmt(A / 10)} × ${fmt(B / 10)}`, A * B / 100, { tol: 1e-6, sol: `${A} × ${B} = ${A * B}. There are 2 decimal places in total, so ${fmt(A * B / 100)}` }); }
      let b, p; do { b = pick([20, 25, 40, 50, 80, 200]); p = pick([10, 20, 25, 40, 50, 60, 75]); } while ((b * p) % 100);
      return num(`What percentage of ${b} is ${b * p / 100}?`, p, { sol: `${b * p / 100} ÷ ${b} = ${p / 100} = ${p}%` });
    } },
    { id: 'ratio', name: 'Ratio and rates', gen() {
      const k = ri(0, 4);
      if (k === 0) { let a, b; do { a = ri(1, 7); b = ri(1, 7); } while (a === b || gcd(a, b) > 1); const u = ri(2, 15), N = (a + b) * u; return num(`Share $${N} in the ratio ${a} : ${b}. How much is the larger share?`, Math.max(a, b) * u, { sol: `${a} + ${b} = ${a + b} parts. One part = ${N} ÷ ${a + b} = ${u}. Larger share = ${Math.max(a, b)} × ${u} = $${Math.max(a, b) * u}` }); }
      if (k === 1) { const n = ri(3, 8), c = ri(15, 250), m = ri(2, 12); return num(`${n} pens cost ${money(n * c / 100)}. How much do ${m} pens cost, in dollars?`, m * c / 100, { tol: 0.005, sol: `One pen = ${money(n * c / 100)} ÷ ${n} = ${money(c / 100)}. ${m} pens = ${money(m * c / 100)}` }); }
      if (k === 2) { let a, b; do { a = ri(1, 9); b = ri(1, 9); } while (a === b || gcd(a, b) > 1); const f = ri(2, 8); return mc(`Simplify the ratio ${a * f} : ${b * f}`, `${a} : ${b}`, [`${b} : ${a}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`, `${a * 2} : ${b * 3}`], `Both numbers divide by ${f}: ${a} : ${b}`); }
      if (k === 3) { const p = ri(2, 6), kk = ri(10, 60) , q = ri(2, 12); return num(`A recipe for ${p} people uses ${p * kk} g of flour. How many grams for ${q} people?`, q * kk, { sol: `For 1 person: ${p * kk} ÷ ${p} = ${kk} g. For ${q}: ${q * kk} g` }); }
      const s = ri(4, 20) * 5, t = ri(2, 5);
      return num(`A car travels ${s * t} km in ${t} hours. What is its average speed in km/h?`, s, { sol: `Speed = distance ÷ time = ${s * t} ÷ ${t} = ${s} km/h` });
    } },
    { id: 'pow', name: 'Powers and roots', gen() {
      const k = ri(0, 4);
      if (k === 0) { const [a, n] = pick([[2, ri(2, 9)], [3, ri(2, 6)], [4, ri(2, 4)], [5, ri(2, 4)], [10, ri(2, 5)]]); return num(`${a}${sup(n)}`, a ** n, { sol: `${a} multiplied by itself ${n} times = ${a ** n}` }); }
      if (k === 1) { const n = ri(2, 15); return num(`√${n * n}`, n, { sol: `${n} × ${n} = ${n * n}, so √${n * n} = ${n}` }); }
      if (k === 2) { const a = ri(2, 9); return pick([1, 2]) === 1 ? num(`(−${a})${sup(2)}`, a * a, { sol: `(−${a}) × (−${a}) = ${a * a}. Two negatives make a positive.` }) : num(`−${a}${sup(2)}`, -a * a, { sol: `Only the ${a} is squared: −(${a} × ${a}) = −${a * a}` }); }
      if (k === 3) { const n = ri(2, 6); return num(`∛${n ** 3}`, n, { sol: `${n} × ${n} × ${n} = ${n ** 3}, so the cube root is ${n}` }); }
      const a = ri(2, 9), b = ri(2, 9);
      return num(`${a}${sup(2)} + ${b}${sup(2)}`, a * a + b * b, { sol: `${a * a} + ${b * b} = ${a * a + b * b}` });
    } },
    { id: 'alg7', name: 'Algebra', gen() {
      const k = ri(0, 4);
      if (k === 0) { const v = nz(-5, 6), a = nz(-6, 6), b = nz(-12, 12); return pick([0, 1]) ? num(`If x = ${neg(v)}, find ${ex([[a, 'x'], [b, '']])}`, a * v + b, { sol: `${neg(a)} × ${par(v)} = ${neg(a * v)}, then ${b < 0 ? '− ' + -b : '+ ' + b} = ${neg(a * v + b)}` }) : num(`If x = ${neg(v)}, find ${ex([[a, x2], [b, '']])}`, a * v * v + b, { sol: `x² = ${v * v}. ${neg(a)} × ${v * v} = ${neg(a * v * v)}, then ${b < 0 ? '− ' + -b : '+ ' + b} = ${neg(a * v * v + b)}` }); }
      if (k === 1) { const a = ri(2, 9), x = nz(-10, 12), b = nz(-20, 20), c = a * x + b; return num(`Solve ${ex([[a, 'x'], [b, '']])} = ${neg(c)}. What is x?`, x, { sol: `${b < 0 ? 'Add ' + -b : 'Subtract ' + b} on both sides: ${a}x = ${neg(c - b)}. Divide by ${a}: x = ${neg(x)}` }); }
      if (k === 2) { const a = ri(2, 6), m = nz(-8, 10), b = nz(-10, 10), x = a * m, c = m + b; return num(`Solve <span class="fr"><span>x</span><span>${a}</span></span> ${b < 0 ? '− ' + -b : '+ ' + b} = ${neg(c)}. What is x?`, x, { sol: `x/${a} = ${neg(m)}, so x = ${neg(m)} × ${a} = ${neg(x)}` }); }
      if (k === 3) { const a = nz(-6, 9), b = nz(-6, 9), c = nz(-6, 9), d = nz(-6, 9); const R = ex([[a + c, 'x'], [b + d, 'y']]); return mc(`Simplify ${ex([[a, 'x'], [b, 'y']])} ${c < 0 ? '− ' + (c === -1 ? '' : -c) : '+ ' + (c === 1 ? '' : c)}x ${d < 0 ? '− ' + (d === -1 ? '' : -d) : '+ ' + (d === 1 ? '' : d)}y`, R, [ex([[a - c, 'x'], [b + d, 'y']]), ex([[a + c, 'x'], [b - d, 'y']]), ex([[a + b + c + d, 'xy']]), ex([[a + c + 1, 'x'], [b + d, 'y']]), ex([[a + c, 'x'], [b + d - 1, 'y']])], `Collect the x terms (${neg(a)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}) and the y terms (${neg(b)} ${d < 0 ? '−' : '+'} ${Math.abs(d)}): ${R}`); }
      const a = ri(2, 6), b = ri(2, 6), c = nz(-9, 9); const R = ex([[a * b, 'x'], [a * c, '']]);
      return mc(`Expand ${a}(${ex([[b, 'x'], [c, '']])})`, R, [ex([[a * b, 'x'], [c, '']]), ex([[a + b, 'x'], [a * c, '']]), ex([[a * b, 'x'], [-a * c, '']]), ex([[b, 'x'], [a * c, '']])], `Multiply both terms by ${a}: ${R}`);
    } },
    { id: 'geo7', name: 'Shapes and angles', gen() {
      const k = ri(0, 6);
      if (k === 0) { const l = ri(3, 20), w = ri(2, 15); return pick([0, 1]) ? num(`A rectangle is ${l} cm by ${w} cm. What is its area in cm²?`, l * w, { sol: `Area = length × width = ${l} × ${w} = ${l * w} cm²` }) : num(`A rectangle is ${l} cm by ${w} cm. What is its perimeter in cm?`, 2 * (l + w), { sol: `Perimeter = 2 × (${l} + ${w}) = ${2 * (l + w)} cm` }); }
      if (k === 1) { const b = ri(2, 12) * 2, h = ri(3, 15); return num(`A triangle has base ${b} cm and height ${h} cm. What is its area in cm²?`, b * h / 2, { sol: `Area = ½ × base × height = ½ × ${b} × ${h} = ${b * h / 2} cm²` }); }
      if (k === 2) { const r = ri(2, 15); return pick([0, 1]) ? dp1(`A circle has radius ${r} cm. What is its area in cm²?`, Math.PI * r * r, `Area = πr² = π × ${r * r} = ${r1(Math.PI * r * r)} cm²`) : dp1(`A circle has radius ${r} cm. What is its circumference in cm?`, 2 * Math.PI * r, `Circumference = 2πr = 2 × π × ${r} = ${r1(2 * Math.PI * r)} cm`); }
      if (k === 3) { const a = ri(20, 100), b = ri(15, 160 - a); return num(`Two angles of a triangle are ${a}° and ${b}°. What is the third angle?`, 180 - a - b, { sol: `Angles in a triangle add to 180°: 180 − ${a} − ${b} = ${180 - a - b}°` }); }
      if (k === 4) { const a = ri(15, 165); return num(`Two angles sit on a straight line. One is ${a}°. What is the other?`, 180 - a, { sol: `Angles on a straight line add to 180°: 180 − ${a} = ${180 - a}°` }); }
      if (k === 5) { const n = ri(5, 10), nm = { 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon' }[n]; return num(`What do the interior angles of a ${nm} (${n} sides) add up to, in degrees?`, (n - 2) * 180, { sol: `(n − 2) × 180 = ${n - 2} × 180 = ${(n - 2) * 180}°` }); }
      const l = ri(2, 12), w = ri(2, 10), h = ri(2, 10);
      return num(`A box is ${l} cm long, ${w} cm wide and ${h} cm tall. What is its volume in cm³?`, l * w * h, { sol: `Volume = ${l} × ${w} × ${h} = ${l * w * h} cm³` });
    } },
    { id: 'stat7', name: 'Averages', gen() {
      const k = ri(0, 3), n = pick([5, 7]);
      let v = Array.from({ length: n }, () => ri(1, 20));
      const show = a => a.join(', ');
      if (k === 0) { let tries = 0; while ((v.reduce((s, x) => s + x, 0) % n) && tries++ < 50) v = Array.from({ length: n }, () => ri(1, 20)); const s = v.reduce((a, x) => a + x, 0); return num(`Find the mean of: ${show(v)}`, s / n, { tol: 0.06, sol: `Add them: ${s}. Divide by ${n}: ${fmt(r2(s / n))}` }); }
      if (k === 1) { const so = [...v].sort((a, b) => a - b); return num(`Find the median of: ${show(v)}`, so[(n - 1) / 2], { sol: `In order: ${show(so)}. The middle value is ${so[(n - 1) / 2]}` }); }
      if (k === 2) { const mx = Math.max(...v), mn = Math.min(...v); return num(`Find the range of: ${show(v)}`, mx - mn, { sol: `Highest − lowest = ${mx} − ${mn} = ${mx - mn}` }); }
      const pool = shuffle(Array.from({ length: 20 }, (_, i) => i + 1)).slice(0, n - 1); const m = pool[0]; v = shuffle([...pool, m]);
      return num(`Find the mode of: ${show(v)}`, m, { sol: `${m} appears twice, more than any other number.` });
    } },
    { id: 'prob7', name: 'Probability', gen() {
      const k = ri(0, 3);
      if (k === 0) { const r = ri(1, 8), b = ri(1, 8), g = ri(1, 6), t = r + b + g, [c, x] = pick([['red', r], ['blue', b], ['green', g]]); return frac(`A bag has ${r} red, ${b} blue and ${g} green counters. One is picked at random. What is the probability it is ${c}?`, x, t, `${x} ${c} out of ${t} counters = ${fr(x, t)}`); }
      if (k === 1) { const kk = ri(1, 5); return frac(`A fair dice is rolled. What is the probability of getting a number greater than ${kk}?`, 6 - kk, 6, `Numbers greater than ${kk}: ${6 - kk} out of 6 = ${fr(6 - kk, 6)}`); }
      if (k === 2) { const r = ri(1, 9), t = r + ri(2, 12); return frac(`The probability of rain tomorrow is ${fr(r, t)}. What is the probability it does not rain?`, t - r, t, `1 − ${fr(r, t)} = ${fr(t - r, t)}`); }
      const n = pick([30, 60, 120, 300]), f = ri(1, 6);
      return num(`A fair dice is rolled ${n} times. How many times would you expect to roll a ${f}?`, n / 6, { sol: `Probability ${fr(1, 6)} × ${n} rolls = ${n / 6}` });
    } },
  ];

  // ---------------- Grade 9 (MYP 4) ----------------
  const stdNum = (m, e) => { // m two digits (e.g. 34 => 3.4), e exponent
    const d = String(m);
    if (e > 0) { let s = d + '0'.repeat(e - 1); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    return '0.' + '0'.repeat(-e - 1) + d.replace(/0+$/, '');
  };
  const sf = (m, e) => `${fmt(m)} × 10${sup(e)}`;
  const g9 = [
    { id: 'ind', name: 'Indices and standard form', gen() {
      const k = ri(0, 5), a = pick(['x', 'y', 'a', '2', '3']), m = ri(2, 9), n = ri(2, 6);
      if (k === 0) return num(`${a}${sup(m)} × ${a}${sup(n)} = ${a}<sup>k</sup>. What is k?`, m + n, { sol: `Multiplying: add the powers. ${m} + ${n} = ${m + n}` });
      if (k === 1) { const big = m + n; return num(`${a}${sup(big)} ÷ ${a}${sup(n)} = ${a}<sup>k</sup>. What is k?`, m, { sol: `Dividing: subtract the powers. ${big} − ${n} = ${m}` }); }
      if (k === 2) { const p = ri(2, 5), q = ri(2, 5); return num(`(${a}${sup(p)})${sup(q)} = ${a}<sup>k</sup>. What is k?`, p * q, { sol: `Power of a power: multiply. ${p} × ${q} = ${p * q}` }); }
      if (k === 3) { const b = pick([2, 3, 4, 5, 10]), p = ri(1, b === 2 ? 5 : 3); return frac(`${b}${sup(-p)}`, 1, b ** p, `A negative power means 1 over: 1/${b}${sup(p)} = ${fr(1, b ** p)}`); }
      if (k === 4) { let mm; do mm = ri(11, 99); while (mm % 10 === 0); const e = pick([-5, -4, -3, -2, 3, 4, 5, 6, 7]), M = mm / 10; return mc(`Write ${stdNum(mm, e)} in standard form.`, sf(M, e), [sf(M, e - 1), sf(M, e + 1), sf(mm, e - 1), sf(M, -e)], `Move the decimal point so one digit is in front: ${sf(M, e)}`); }
      let A, B; do { A = ri(1, 4); B = ri(2, 4); } while (A * B >= 10); const p = ri(2, 6), q = ri(2, 6);
      return mc(`(${sf(A, p)}) × (${sf(B, q)})`, sf(A * B, p + q), [sf(A * B, p * q), sf(A + B, p + q), sf(A * B, p + q - 1), sf(A * B, p + q + 1)], `Multiply the numbers: ${A} × ${B} = ${A * B}. Add the powers: ${p} + ${q} = ${p + q}`);
    } },
    { id: 'expand', name: 'Expanding and factorising', gen() {
      const k = ri(0, 4);
      if (k === 0) { const a = nz(-9, 9), b = nz(-9, 9), R = quad(1, a + b, a * b); return mc(`Expand ${bin(a)}${bin(b)}`, R, [quad(1, a * b, a + b), quad(1, a + b, -a * b), quad(1, a - b, a * b), quad(1, 0, a * b), quad(1, a + b + 1, a * b)], `x × x = x², x × ${neg(b)} + ${neg(a)} × x = ${ex([[a + b, 'x']])}, ${neg(a)} × ${neg(b)} = ${neg(a * b)}. So ${R}`); }
      if (k === 1) {
        let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (Math.abs(a) === Math.abs(b));
        const key = (p, q) => [p, q].sort((m, n) => m - n).join(','), seen = new Set([key(a, b)]), w = [];
        for (const [p, q] of [[-a, -b], [a, -b], [-a, b], [a * b, 1], [a + b, 1], [a, b + 1]]) { if (p && q && !seen.has(key(p, q))) { seen.add(key(p, q)); w.push(bin(p) + bin(q)); } }
        return mc(`Factorise ${quad(1, a + b, a * b)}`, bin(a) + bin(b), w, `Find two numbers that multiply to ${neg(a * b)} and add to ${neg(a + b)}: ${neg(a)} and ${neg(b)}. So ${bin(a)}${bin(b)}`);
      }
      if (k === 2) { let f, p, q; do { f = ri(2, 9); p = ri(1, 9); q = nz(-9, 9); } while (gcd(p, q) > 1); const R = `${f}(${ex([[p, 'x'], [q, '']])})`; return mc(`Factorise fully ${ex([[f * p, 'x'], [f * q, '']])}`, R, [`${f}(${ex([[p, 'x'], [-q, '']])})`, `${f}(${ex([[p, 'x'], [f * q, '']])})`, `${f * p}(x ${q < 0 ? '−' : '+'} ${Math.abs(q)})`, `${f}x(${ex([[p, ''], [q, 'x']])})`], `The highest common factor is ${f}: ${R}`); }
      if (k === 3) { const n = ri(2, 12); return mc(`Factorise ${x2} − ${n * n}`, bin(n) + bin(-n), [bin(-n) + bin(-n), bin(n) + bin(n), `(x − ${n * n})(x + 1)`, `x(x − ${n})`], `Difference of two squares: ${x2} − ${n}² = ${bin(n)}${bin(-n)}`); }
      const a = ri(1, 5), b = nz(-9, 9), c = ri(1, 5), d = nz(-9, 9);
      return num(`Expand (${ex([[a, 'x'], [b, '']])})(${ex([[c, 'x'], [d, '']])}). What is the number in front of x?`, a * d + b * c, { sol: `The x terms: ${a}x × ${par(d)} + ${par(b)} × ${c}x = ${neg(a * d)}x + ${par(b * c)}x = ${neg(a * d + b * c)}x` });
    } },
    { id: 'lin9', name: 'Linear equations', gen() {
      const k = ri(0, 3), x = nz(-9, 12);
      if (k === 0) { const a = ri(2, 7), b = nz(-9, 9), c = a * (x + b); return num(`Solve ${a}(${ex([[1, 'x'], [b, '']])}) = ${neg(c)}`, x, { sol: `Divide by ${a}: x ${b < 0 ? '− ' + -b : '+ ' + b} = ${neg(c / a)}. So x = ${neg(x)}` }); }
      if (k === 1) { let a, c; do { a = nz(-6, 9); c = nz(-6, 9); } while (a === c); const b = nz(-15, 15), d = a * x + b - c * x; return num(`Solve ${ex([[a, 'x'], [b, '']])} = ${ex([[c, 'x'], [d, '']])}`, x, { sol: `Get x on one side: ${ex([[a - c, 'x']])} = ${neg(d - b)}. So x = ${neg(d - b)} ÷ ${par(a - c)} = ${neg(x)}` }); }
      if (k === 2) { const a = ri(2, 6), b = nz(-9, 9), c = nz(-8, 8), xx = a * c - b; return num(`Solve <span class="fr"><span>${ex([[1, 'x'], [b, '']])}</span><span>${a}</span></span> = ${neg(c)}`, xx, { sol: `Multiply by ${a}: ${ex([[1, 'x'], [b, '']])} = ${neg(a * c)}. So x = ${neg(xx)}` }); }
      let a, b; do { a = ri(2, 6); b = ri(2, 6); } while (a === b); const l = a * b / gcd(a, b), X = l * nz(-4, 5), c = X / a + X / b;
      return num(`Solve <span class="fr"><span>x</span><span>${a}</span></span> + <span class="fr"><span>x</span><span>${b}</span></span> = ${neg(c)}`, X, { sol: `Multiply everything by ${l}: ${l / a}x + ${l / b}x = ${neg(c * l)}, so ${l / a + l / b}x = ${neg(c * l)} and x = ${neg(X)}` });
    } },
    { id: 'sim', name: 'Simultaneous equations', gen() {
      const x = nz(-6, 8), y = nz(-6, 8); let a1, b1, a2, b2;
      do { a1 = nz(-5, 5); b1 = nz(-5, 5); a2 = nz(-5, 5); b2 = nz(-5, 5); } while (a1 * b2 - a2 * b1 === 0);
      const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, askX = pick([true, false]);
      return num(`Solve together:<br>${ex([[a1, 'x'], [b1, 'y']])} = ${neg(c1)}<br>${ex([[a2, 'x'], [b2, 'y']])} = ${neg(c2)}<br>What is ${askX ? 'x' : 'y'}?`, askX ? x : y, { sol: `Eliminate one letter (multiply so the coefficients match, then add or subtract). The solution is x = ${neg(x)}, y = ${neg(y)}. Check: ${neg(a1)}×${par(x)} + ${par(b1)}×${par(y)} = ${neg(c1)}` });
    } },
    { id: 'quad', name: 'Quadratic equations', gen() {
      const k = ri(0, 2);
      if (k === 0) { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q); const big = pick([true, false]); return num(`Solve ${quad(1, -(p + q), p * q)} = 0. Give the ${big ? 'larger' : 'smaller'} solution.`, big ? Math.max(p, q) : Math.min(p, q), { sol: `Factorise: ${bin(-p)}${bin(-q)} = 0, so x = ${neg(p)} or x = ${neg(q)}` }); }
      if (k === 1) { const a = ri(2, 5), n = ri(2, 10); return num(`Solve ${a}${x2} = ${a * n * n}. Give the positive solution.`, n, { sol: `Divide by ${a}: x² = ${n * n}. x = ±${n}, positive solution ${n}` }); }
      const b = nz(-12, 12);
      return num(`Solve ${quad(1, b, 0)} = 0. Give the solution that is not 0.`, -b, { sol: `Factorise: x(${ex([[1, 'x'], [b, '']])}) = 0, so x = 0 or x = ${neg(-b)}` });
    } },
    { id: 'graph', name: 'Straight lines and functions', gen() {
      const k = ri(0, 5);
      if (k === 0) { const x1 = ri(-6, 5), x2_ = x1 + nz(-6, 6) , y1 = ri(-8, 8), dy = nz(-12, 12), dx = x2_ - x1; if (!dx) return this.gen(); return frac(`Find the gradient of the line through (${neg(x1)}, ${neg(y1)}) and (${neg(x2_)}, ${neg(y1 + dy)}).`, dy, dx, `Gradient = change in y ÷ change in x = ${neg(dy)} ÷ ${par(dx)} = ${fr(dy, dx)}`); }
      if (k === 1) { const m = nz(-5, 5), c = ri(-10, 10), x1 = nz(-4, 4); let xb; do xb = nz(-4, 6); while (xb === x1); return num(`A straight line passes through (${neg(x1)}, ${neg(m * x1 + c)}) and (${neg(xb)}, ${neg(m * xb + c)}). Where does it cross the y-axis? Give the y-value.`, c, { sol: `Gradient = ${neg(m * (xb - x1))} ÷ ${par(xb - x1)} = ${neg(m)}. Then c = y − mx = ${neg(m * x1 + c)} − ${par(m)}×${par(x1)} = ${neg(c)}` }); }
      if (k === 2) { const m = nz(-6, 6), c = nz(-10, 10), v = nz(-5, 5); return num(`y = ${ex([[m, 'x'], [c, '']])}. Find x when y = ${neg(m * v + c)}.`, v, { sol: `${ex([[m, 'x'], [c, '']])} = ${neg(m * v + c)}, so ${ex([[m, 'x']])} = ${neg(m * v)} and x = ${neg(v)}` }); }
      if (k === 3) { const a = ri(2, 5), m = nz(-4, 4), c = nz(-4, 4); return num(`What is the gradient of the line ${a}y = ${ex([[a * m, 'x'], [a * c, '']])}?`, m, { sol: `Divide by ${a}: y = ${ex([[m, 'x'], [c, '']])}. The gradient is ${neg(m)}` }); }
      if (k === 4) { const m = pick([2, 3, 4, 5, -2, -3, -4, -5]), c = nz(-6, 6); return frac(`What is the gradient of a line perpendicular to y = ${ex([[m, 'x'], [c, '']])}?`, -1, m, `Perpendicular gradients multiply to −1: −1 ÷ ${par(m)} = ${fr(-1, m)}`); }
      const a = nz(-3, 3), b = nz(-6, 6), c = nz(-9, 9), v = nz(-4, 4);
      return num(`f(x) = ${quad(a, b, c)}. Find f(${neg(v)}).`, a * v * v + b * v + c, { sol: `${neg(a)}×${par(v)}² + ${par(b)}×${par(v)} + ${par(c)} = ${neg(a * v * v)} + ${par(b * v)} + ${par(c)} = ${neg(a * v * v + b * v + c)}` });
    } },
    { id: 'pyth', name: 'Pythagoras', gen() {
      const k = ri(0, 2);
      if (k === 0) { if (pick([0, 1])) { const [p, q, r] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), f = ri(1, 3); return num(`Find the hypotenuse x (cm).`, r * f, { sol: `x² = ${p * f}² + ${q * f}² = ${(p * f) ** 2 + (q * f) ** 2}, so x = ${r * f} cm`, fig: tri(p * f + ' cm', q * f + ' cm', 'x') }); } const a = ri(3, 15), b = ri(3, 15), h = Math.hypot(a, b); return dp1(`Find the hypotenuse x (cm).`, h, `x² = ${a}² + ${b}² = ${a * a + b * b}, x = √${a * a + b * b} = ${r1(h)} cm`, tri(a + ' cm', b + ' cm', 'x')); }
      if (k === 1) { const a = ri(3, 12), c = a + ri(2, 10), b = Math.sqrt(c * c - a * a); return dp1(`Find the missing side x (cm).`, b, `x² = ${c}² − ${a}² = ${c * c - a * a}, x = √${c * c - a * a} = ${r1(b)} cm`, tri(a + ' cm', 'x', c + ' cm')); }
      const x1 = ri(-5, 5), y1 = ri(-5, 5), dx = nz(-7, 7), dy = nz(-7, 7), d = Math.hypot(dx, dy);
      return dp1(`Find the distance between (${neg(x1)}, ${neg(y1)}) and (${neg(x1 + dx)}, ${neg(y1 + dy)}).`, d, `Across ${Math.abs(dx)}, up ${Math.abs(dy)}: √(${dx * dx} + ${dy * dy}) = √${dx * dx + dy * dy} = ${r1(d)}`);
    } },
    { id: 'trig', name: 'Trigonometry', gen() {
      const k = ri(0, 3), t = ri(15, 75), rad = t * Math.PI / 180, L = ri(4, 20), th = t + '°';
      if (k === 0) return dp1(`Find x (cm).`, L * Math.sin(rad), `Opposite and hypotenuse: sin ${th} = x ÷ ${L}, so x = ${L} × sin ${th} = ${r1(L * Math.sin(rad))} cm`, tri('', 'x', L + ' cm', th));
      if (k === 1) return dp1(`Find x (cm).`, L * Math.cos(rad), `Adjacent and hypotenuse: cos ${th} = x ÷ ${L}, so x = ${L} × cos ${th} = ${r1(L * Math.cos(rad))} cm`, tri('x', '', L + ' cm', th));
      if (k === 2) return dp1(`Find x (cm).`, L * Math.tan(rad), `Opposite and adjacent: tan ${th} = x ÷ ${L}, so x = ${L} × tan ${th} = ${r1(L * Math.tan(rad))} cm`, tri(L + ' cm', 'x', '', th));
      const o = ri(3, 15), a = ri(3, 15), ang = Math.atan(o / a) * 180 / Math.PI;
      return dp1(`Find the angle θ in degrees.`, ang, `tan θ = opposite ÷ adjacent = ${o} ÷ ${a}, so θ = tan⁻¹(${fmt(r2(o / a))}…) = ${r1(ang)}°`, tri(a + ' cm', o + ' cm', '', 'θ'));
    } },
    { id: 'ineq', name: 'Inequalities', gen() {
      const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
      const s = pick(['<', '>', '≤', '≥']), a = nz(-6, 6), kk = nz(-8, 8), b = nz(-15, 15), c = a * kk + b, s2 = a < 0 ? flip[s] : s;
      if (pick([0, 1]) || a < 0) return mc(`Solve ${ex([[a, 'x'], [b, '']])} ${s} ${neg(c)}`, `x ${s2} ${neg(kk)}`, [`x ${flip[s2]} ${neg(kk)}`, `x ${s2} ${neg(-kk)}`, `x ${flip[s2]} ${neg(-kk)}`], `${b < 0 ? 'Add ' + -b : 'Subtract ' + b}: ${ex([[a, 'x']])} ${s} ${neg(c - b)}. Divide by ${neg(a)}${a < 0 ? ' and flip the sign, because you divided by a negative' : ''}: x ${s2} ${neg(kk)}`);
      const strict = s === '>' ;
      if (s === '>' || s === '≥') return num(`What is the smallest whole number x with ${ex([[a, 'x'], [b, '']])} ${s} ${neg(c)}?`, strict ? kk + 1 : kk, { sol: `Solve: x ${s} ${neg(kk)}. Smallest whole number: ${neg(strict ? kk + 1 : kk)}` });
      return num(`What is the largest whole number x with ${ex([[a, 'x'], [b, '']])} ${s} ${neg(c)}?`, s === '<' ? kk - 1 : kk, { sol: `Solve: x ${s} ${neg(kk)}. Largest whole number: ${neg(s === '<' ? kk - 1 : kk)}` });
    } },
    { id: 'money9', name: 'Percentages and interest', gen() {
      const k = ri(0, 4);
      if (k === 0) { const P = pick([500, 1000, 1500, 2000, 5000]), r = pick([2, 3, 4, 5, 6, 8]), n = ri(2, 5), A = P * (1 + r / 100) ** n; return num(`$${P} is invested at ${r}% compound interest per year. How much is it worth after ${n} years? Give dollars to the nearest cent.`, A, { tol: 0.011, calc: true, sol: `${P} × ${fmt(1 + r / 100)}${sup(n)} = ${money(A)}` }); }
      if (k === 1) { const p = pick([5, 10, 12, 15, 20, 25, 30, 40, 50]), a = ri(2, 30) * 20, b = a * (100 + p) / 100; return num(`A price rises from $${a} to $${fmt(b)}. What is the percentage increase?`, p, { tol: 0.06, sol: `Increase ${fmt(b - a)} ÷ ${a} = ${p / 100} = ${p}%` }); }
      if (k === 2) { const O = ri(4, 80) * 5, p = pick([10, 20, 25, 50]), X = O * (100 + p) / 100; return num(`After a ${p}% increase a bike costs ${money(X)}. What was the price before, in dollars?`, O, { tol: 0.005, sol: `${money(X)} is ${100 + p}% of the old price. ${fmt(X)} ÷ ${fmt(1 + p / 100)} = ${money(O)}` }); }
      if (k === 3) { const P = ri(2, 40) * 100, r = pick([2, 3, 4, 5, 6]), t = ri(2, 6); return num(`Simple interest: $${P} at ${r}% per year for ${t} years. How much interest is earned, in dollars?`, P * r * t / 100, { sol: `Interest = ${P} × ${r / 100} × ${t} = $${fmt(P * r * t / 100)}` }); }
      const V = ri(10, 40) * 1000, r = pick([10, 15, 20, 25]), n = ri(2, 4), A = V * (1 - r / 100) ** n;
      return num(`A car worth $${V} loses ${r}% of its value each year. What is it worth after ${n} years? Give dollars to the nearest cent.`, A, { tol: 0.011, calc: true, sol: `${V} × ${fmt(1 - r / 100)}${sup(n)} = ${money(A)}` });
    } },
    { id: 'prob9', name: 'Probability', gen() {
      const k = ri(0, 4);
      if (k === 0) { const kk = ri(1, 5); return frac(`A coin is flipped and a dice is rolled. What is the probability of heads and a number greater than ${kk}?`, 6 - kk, 12, `Independent, so multiply: ½ × ${fr(6 - kk, 6)} = ${fr(6 - kk, 12)}`); }
      if (k === 1) { const r = ri(2, 7), b = ri(2, 8), n = r + b; return frac(`A bag has ${r} red and ${b} blue sweets. Two are taken without replacement. What is the probability both are red?`, r * (r - 1), n * (n - 1), `${fr(r, n)} × ${fr(r - 1, n - 1)} = ${fr(r * (r - 1), n * (n - 1))}`); }
      if (k === 2) { const r = ri(1, 7), b = ri(1, 8), n = r + b; return frac(`A bag has ${r} red and ${b} blue counters. One is picked, put back, then another is picked. What is the probability both are blue?`, b * b, n * n, `${fr(b, n)} × ${fr(b, n)} = ${fr(b * b, n * n)}`); }
      if (k === 3) { const n = ri(2, 4); return frac(`A fair coin is flipped ${n} times. What is the probability of at least one head?`, 2 ** n - 1, 2 ** n, `1 − P(no heads) = 1 − ${fr(1, 2 ** n)} = ${fr(2 ** n - 1, 2 ** n)}`); }
      const N = ri(25, 40), both = ri(2, 8), A = both + ri(3, 12), B = both + ri(3, 10);
      if (A + B - both > N) return this.gen();
      return num(`In a class of ${N}, ${A} play football, ${B} play tennis and ${both} play both. How many play neither?`, N - (A + B - both), { sol: `Play at least one: ${A} + ${B} − ${both} = ${A + B - both}. Neither: ${N} − ${A + B - both} = ${N - (A + B - both)}` });
    } },
    { id: 'vol', name: 'Volume, area and similarity', gen() {
      const k = ri(0, 4), r = ri(2, 10), h = ri(3, 20);
      if (k === 0) return dp1(`A cylinder has radius ${r} cm and height ${h} cm. Find its volume in cm³.`, Math.PI * r * r * h, `V = πr²h = π × ${r * r} × ${h} = ${r1(Math.PI * r * r * h)} cm³`);
      if (k === 1) { const l = ri(2, 12), w = ri(2, 10), hh = ri(2, 10); return num(`A cuboid is ${l} cm × ${w} cm × ${hh} cm. Find its total surface area in cm².`, 2 * (l * w + l * hh + w * hh), { sol: `2 × (${l * w} + ${l * hh} + ${w * hh}) = ${2 * (l * w + l * hh + w * hh)} cm²` }); }
      if (k === 2) return dp1(`A closed cylinder has radius ${r} cm and height ${h} cm. Find its total surface area in cm².`, 2 * Math.PI * r * r + 2 * Math.PI * r * h, `2πr² + 2πrh = ${r1(2 * Math.PI * r * r)} + ${r1(2 * Math.PI * r * h)} = ${r1(2 * Math.PI * r * (r + h))} cm²`);
      if (k === 3) return dp1(`Find the volume of a sphere with radius ${r} cm, in cm³.`, 4 / 3 * Math.PI * r ** 3, `V = ⁴⁄₃πr³ = ⁴⁄₃ × π × ${r ** 3} = ${r1(4 / 3 * Math.PI * r ** 3)} cm³`);
      const f = ri(2, 5), A = ri(2, 15);
      return pick([0, 1]) ? num(`Two similar shapes have lengths in the ratio 1 : ${f}. The small one has area ${A} cm². What is the area of the large one, in cm²?`, A * f * f, { sol: `Areas scale by the square: ${f}² = ${f * f}. ${A} × ${f * f} = ${A * f * f} cm²` })
        : num(`Two similar solids have lengths in the ratio 1 : ${f}. The small one has volume ${A} cm³. What is the volume of the large one, in cm³?`, A * f ** 3, { sol: `Volumes scale by the cube: ${f}³ = ${f ** 3}. ${A} × ${f ** 3} = ${A * f ** 3} cm³` });
    } },
    { id: 'stat9', name: 'Statistics', gen() {
      const k = ri(0, 2);
      if (k === 0) { const n = ri(4, 6), m = ri(5, 15); let v, miss; do { v = Array.from({ length: n - 1 }, () => ri(1, 25)); miss = m * n - v.reduce((a, x) => a + x, 0); } while (miss < 0 || miss > 30); return num(`The mean of ${n} numbers is ${m}. ${n - 1} of them are ${v.join(', ')}. What is the missing number?`, miss, { sol: `Total = ${m} × ${n} = ${m * n}. Known total = ${m * n - miss}. Missing = ${miss}` }); }
      if (k === 1) { const vals = [0, 1, 2, 3, 4], f = vals.map(() => ri(1, 9)), N = f.reduce((a, x) => a + x, 0), S = vals.reduce((a, x, i) => a + x * f[i], 0); return dp1(`The table shows how many pets students have. Find the mean number of pets.${table(['Pets', 'Students'], vals.map((x, i) => [x, f[i]]))}`, S / N, `Total pets = ${S}, students = ${N}. Mean = ${S} ÷ ${N} = ${r2(S / N)}`); }
      const n = pick([6, 8]), v = Array.from({ length: n }, () => ri(1, 30)), so = [...v].sort((a, b) => a - b), md = (so[n / 2 - 1] + so[n / 2]) / 2;
      return num(`Find the median of: ${v.join(', ')}`, md, { sol: `In order: ${so.join(', ')}. Middle two are ${so[n / 2 - 1]} and ${so[n / 2]}, halfway = ${fmt(md)}` });
    } },
  ];

  const MB = { topics: { 7: g7, 9: g9 }, fmt };
  if (typeof module !== 'undefined') module.exports = MB; else root.MB = MB;
})(this);
