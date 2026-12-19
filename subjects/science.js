// Science question bank for Home Bucks.
// Grade 7 follows IB MYP Sciences Year 2, Grade 9 follows IB MYP Sciences Year 4 (integrated).
(function (root) {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Each item: [question, right answer, wrong 1, wrong 2, wrong 3, explanation]
  const bank = items => { let deck = []; return () => { if (!deck.length) deck = shuffle(items.slice()); const [q, a, w1, w2, w3, sol] = deck.pop(); const options = shuffle([a, w1, w2, w3]); return { type: 'mc', q, options, correct: options.indexOf(a), sol, calc: false }; }; };
  const mix = (b, ...gens) => () => (Math.random() < 0.7 ? b() : pick(gens)());

  // Numeric helpers. Answers are rounded to 2 dp to remove floating-point noise.
  const r2 = x => Math.round(x * 100) / 100;
  const r1 = x => Math.round(x * 10) / 10;
  const f = x => String(r2(x));
  const num = (q, answer, sol, tol = 1e-6) => ({ type: 'num', q, answer: r2(answer), tol, sol, calc: true });

  // ---------- Grade 7 calculations ----------
  const MOVERS = [['A cyclist', 3, 12], ['A runner', 2, 8], ['A toy car', 1, 5], ['A train', 20, 60], ['A swimmer', 1, 2]];
  const speedCalc = () => {
    const [who, lo, hi] = pick(MOVERS), v = ri(lo, hi), t = ri(2, 20), d = v * t, k = ri(0, 3);
    if (k === 0) return num(`${who} travels ${d} m in ${t} s. What is the average speed, in m/s?`, v, `Speed = distance ÷ time = ${d} ÷ ${t} = ${v} m/s.`);
    if (k === 1) return num(`${who} moves at a steady ${v} m/s for ${t} s. How far does it go, in metres?`, d, `Distance = speed × time = ${v} × ${t} = ${d} m.`);
    if (k === 2) return num(`${who} travels ${d} m at a steady ${v} m/s. How long does it take, in seconds?`, t, `Time = distance ÷ speed = ${d} ÷ ${v} = ${t} s.`);
    const h = ri(2, 5), s = 10 * ri(4, 11);
    return num(`A car travels ${s * h} km in ${h} hours. What is its average speed, in km/h?`, s, `Speed = ${s * h} ÷ ${h} = ${s} km/h.`);
  };
  const densityCalc = () => {
    const rho = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0.5, 0.8, 1.2, 2.5, 2.7]), V = ri(2, 40), m = r2(rho * V);
    if (Math.random() < 0.6) return num(`A block has a mass of ${f(m)} g and a volume of ${V} cm³. What is its density, in g/cm³?`, rho, `Density = mass ÷ volume = ${f(m)} ÷ ${V} = ${f(rho)} g/cm³.`);
    return num(`A material has a density of ${f(rho)} g/cm³. What is the mass of ${V} cm³ of it, in grams?`, m, `Mass = density × volume = ${f(rho)} × ${V} = ${f(m)} g.`);
  };
  const weightCalc = () => {
    const m = ri(2, 90), k = ri(0, 2);
    if (k === 0) return num(`What is the weight of a ${m} kg object on Earth, in newtons? (Use g = 10 N/kg.)`, m * 10, `Weight = mass × g = ${m} × 10 = ${m * 10} N.`);
    if (k === 1) return num(`An object weighs ${m * 10} N on Earth. What is its mass, in kg? (Use g = 10 N/kg.)`, m, `Mass = weight ÷ g = ${m * 10} ÷ 10 = ${m} kg.`);
    const mm = 5 * ri(1, 20);
    return num(`On the Moon, g = 1.6 N/kg. What does a ${mm} kg astronaut weigh there, in newtons?`, 1.6 * mm, `Weight = ${mm} × 1.6 = ${f(1.6 * mm)} N.`);
  };
  const efficiency7 = () => {
    const E = pick([100, 200, 400, 500, 1000, 2000]), p = 5 * ri(1, 19), u = E * p / 100;
    const dev = pick(['A lamp', 'A motor', 'A kettle', 'A speaker']);
    if (Math.random() < 0.5) return num(`${dev} is supplied with ${E} J of energy and transfers ${u} J usefully. What is its efficiency, in %?`, p, `Efficiency = ${u} ÷ ${E} × 100 = ${p}%.`);
    return num(`${dev} is supplied with ${E} J of energy and transfers ${u} J usefully. How much energy is wasted, in joules?`, E - u, `Wasted = ${E} − ${u} = ${E - u} J.`);
  };
  const unitCalc = () => {
    const k = ri(0, 9);
    if (k === 0) { const a = ri(2, 95); return num(`Convert ${a / 10} km into metres.`, a * 100, `1 km = 1000 m, so ${a / 10} × 1000 = ${a * 100} m.`); }
    if (k === 1) { const a = ri(11, 300); return num(`Convert ${a / 100} m into centimetres.`, a, `1 m = 100 cm, so ${a / 100} × 100 = ${a} cm.`); }
    if (k === 2) { const a = ri(20, 900); return num(`Convert ${a} cm into metres.`, a / 100, `100 cm = 1 m, so ${a} ÷ 100 = ${a / 100} m.`); }
    if (k === 3) { const a = 50 * ri(1, 99); return num(`Convert ${a} g into kilograms.`, a / 1000, `1000 g = 1 kg, so ${a} ÷ 1000 = ${a / 1000} kg.`); }
    if (k === 4) { const a = ri(2, 50); return num(`Convert ${a / 10} kg into grams.`, a * 100, `1 kg = 1000 g, so ${a / 10} × 1000 = ${a * 100} g.`); }
    if (k === 5) { const a = 50 * ri(1, 40); return num(`Convert ${a} ml into litres.`, a / 1000, `1000 ml = 1 litre, so ${a} ÷ 1000 = ${a / 1000} litres.`); }
    if (k === 6) { const a = ri(2, 30); return num(`Convert ${a / 10} litres into millilitres.`, a * 100, `1 litre = 1000 ml, so ${a / 10} × 1000 = ${a * 100} ml.`); }
    if (k === 7) { const a = ri(2, 15); return num(`Convert ${a} minutes into seconds.`, a * 60, `1 minute = 60 s, so ${a} × 60 = ${a * 60} s.`); }
    if (k === 8) { const a = ri(3, 12); return num(`Convert ${a / 2} hours into minutes.`, a * 30, `1 hour = 60 minutes, so ${a / 2} × 60 = ${a * 30} minutes.`); }
    const a = ri(15, 300); return num(`Convert ${a} mm into centimetres.`, a / 10, `10 mm = 1 cm, so ${a} ÷ 10 = ${a / 10} cm.`);
  };
  const meanCalc = () => {
    const b = ri(10, 80), xs = [b + ri(-3, 3), b + ri(-3, 3), b + ri(-3, 3)], s = xs[0] + xs[1] + xs[2];
    const what = pick(['time for a ball to roll down a ramp', 'time for sugar to dissolve', 'height a ball bounced']);
    const u = what.startsWith('height') ? 'cm' : 's';
    if (Math.random() < 0.75) return num(`Three repeat readings of the ${what} were ${xs[0]} ${u}, ${xs[1]} ${u} and ${xs[2]} ${u}. What is the mean, in ${u}, to 1 decimal place?`, r1(s / 3), `Mean = (${xs[0]} + ${xs[1]} + ${xs[2]}) ÷ 3 = ${s} ÷ 3 = ${r1(s / 3)} ${u} (1 dp).`, 0.06);
    const mx = Math.max(...xs), mn = Math.min(...xs);
    return num(`Three repeat readings of the ${what} were ${xs[0]} ${u}, ${xs[1]} ${u} and ${xs[2]} ${u}. What is the range of the readings, in ${u}?`, mx - mn, `Range = largest − smallest = ${mx} − ${mn} = ${mx - mn} ${u}.`);
  };

  // ---------- Grade 9 calculations ----------
  const fmaCalc = () => {
    const car = Math.random() < 0.3, m = car ? 100 * ri(8, 20) : ri(2, 60), a = car ? ri(1, 4) : ri(1, 8), F = m * a, k = ri(0, 2);
    const obj = car ? 'A car' : pick(['A trolley', 'A box', 'A sledge']);
    if (k === 0) return num(`${obj} of mass ${m} kg accelerates at ${a} m/s². What is the resultant force on it, in N?`, F, `F = m × a = ${m} × ${a} = ${F} N.`);
    if (k === 1) return num(`A resultant force of ${F} N acts on ${obj.toLowerCase()} of mass ${m} kg. What is its acceleration, in m/s²?`, a, `a = F ÷ m = ${F} ÷ ${m} = ${a} m/s².`);
    return num(`A resultant force of ${F} N gives ${obj.toLowerCase()} an acceleration of ${a} m/s². What is its mass, in kg?`, m, `m = F ÷ a = ${F} ÷ ${a} = ${m} kg.`);
  };
  const accelCalc = () => {
    const k = ri(0, 2);
    if (k === 2) {
      const u = ri(0, 10), v = u + ri(5, 30), t = ri(3, 9), a = (v - u) / t;
      return num(`A cyclist speeds up from ${u} m/s to ${v} m/s in ${t} s. What is the acceleration, in m/s², to 1 decimal place?`, r1(a), `a = (v − u) ÷ t = (${v} − ${u}) ÷ ${t} = ${r1(a)} m/s² (1 dp).`, 0.06);
    }
    const u = ri(0, 15), a = ri(1, 5), t = ri(2, 10), v = u + a * t;
    if (k === 0) return num(`A car speeds up from ${u} m/s to ${v} m/s in ${t} s. What is its acceleration, in m/s²?`, a, `a = (v − u) ÷ t = (${v} − ${u}) ÷ ${t} = ${a} m/s².`);
    return num(`A car slows down steadily from ${v} m/s to ${u} m/s in ${t} s. What is its deceleration, in m/s²?`, a, `Deceleration = (${v} − ${u}) ÷ ${t} = ${a} m/s².`);
  };
  const ohmCalc = () => {
    const I = pick([0.2, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), R = ri(2, 50), V = r2(I * R), k = ri(0, 2);
    if (k === 0) return num(`A current of ${I} A flows through a ${R} Ω resistor. What is the potential difference across it, in volts?`, V, `V = I × R = ${I} × ${R} = ${f(V)} V.`);
    if (k === 1) return num(`A potential difference of ${f(V)} V drives a current of ${I} A through a resistor. What is its resistance, in Ω?`, R, `R = V ÷ I = ${f(V)} ÷ ${I} = ${R} Ω.`);
    return num(`A potential difference of ${f(V)} V is across a ${R} Ω resistor. What current flows, in amps?`, I, `I = V ÷ R = ${f(V)} ÷ ${R} = ${I} A.`);
  };
  const elecPowerCalc = () => {
    const V = pick([1.5, 3, 6, 9, 12, 230]), I = pick([0.1, 0.2, 0.5, 1, 2, 3, 4, 5]), P = r2(V * I), k = ri(0, 2);
    if (k === 0) return num(`A device runs on ${V} V and draws a current of ${I} A. What is its power, in watts?`, P, `P = V × I = ${V} × ${I} = ${f(P)} W.`);
    if (k === 1) return num(`A ${f(P)} W device runs on ${V} V. What current does it draw, in amps?`, I, `I = P ÷ V = ${f(P)} ÷ ${V} = ${I} A.`);
    const t = ri(2, 60), Ic = ri(1, 10);
    return num(`A current of ${Ic} A flows for ${t} s. How much charge flows, in coulombs?`, Ic * t, `Q = I × t = ${Ic} × ${t} = ${Ic * t} C.`);
  };
  const waveCalc = () => {
    const k = ri(0, 3);
    if (k === 3) {
      const [fq, lam] = pick([[170, 2], [340, 1], [680, 0.5], [85, 4], [1360, 0.25], [272, 1.25], [425, 0.8], [200, 1.7]]);
      return num(`Sound travels at 340 m/s in air. What is the wavelength of a ${fq} Hz sound, in metres?`, lam, `λ = v ÷ f = 340 ÷ ${fq} = ${lam} m.`);
    }
    const fq = ri(2, 50), lam = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), v = r2(fq * lam);
    if (k === 0) return num(`A wave has a frequency of ${fq} Hz and a wavelength of ${lam} m. What is its speed, in m/s?`, v, `v = f × λ = ${fq} × ${lam} = ${f(v)} m/s.`);
    if (k === 1) return num(`A wave travels at ${f(v)} m/s with a frequency of ${fq} Hz. What is its wavelength, in metres?`, lam, `λ = v ÷ f = ${f(v)} ÷ ${fq} = ${lam} m.`);
    return num(`A wave travels at ${f(v)} m/s with a wavelength of ${lam} m. What is its frequency, in Hz?`, fq, `f = v ÷ λ = ${f(v)} ÷ ${lam} = ${fq} Hz.`);
  };
  const echoCalc = () => {
    const t = pick([0.2, 0.4, 0.5, 1, 1.2, 1.5, 2, 3, 4]);
    if (Math.random() < 0.5) return num(`A shout echoes off a cliff and returns after ${t} s. Sound travels at 340 m/s. How far away is the cliff, in metres?`, 340 * t / 2, `The sound goes there and back: distance = 340 × ${t} ÷ 2 = ${f(340 * t / 2)} m.`);
    return num(`A ship's sonar pulse returns from the seabed after ${t} s. Sound travels at 1500 m/s in water. How deep is the sea, in metres?`, 1500 * t / 2, `There and back: depth = 1500 × ${t} ÷ 2 = ${f(1500 * t / 2)} m.`);
  };
  const keCalc = () => {
    const m = 2 * ri(1, 40), v = ri(1, 15), E = m * v * v / 2;
    if (Math.random() < 0.8) return num(`An object of mass ${m} kg moves at ${v} m/s. What is its kinetic energy, in joules?`, E, `KE = ½ × m × v² = 0.5 × ${m} × ${v}² = ${E} J.`);
    return num(`An object moving at ${v} m/s has ${E} J of kinetic energy. What is its mass, in kg?`, m, `m = 2 × KE ÷ v² = 2 × ${E} ÷ ${v * v} = ${m} kg.`);
  };
  const gpeCalc = () => {
    const m = ri(1, 80), h = ri(1, 30), E = 10 * m * h;
    if (Math.random() < 0.8) return num(`A ${m} kg object is lifted ${h} m. How much gravitational potential energy does it gain, in joules? (Use g = 10 N/kg.)`, E, `GPE = m × g × h = ${m} × 10 × ${h} = ${E} J.`);
    return num(`A ${m} kg object gains ${E} J of gravitational potential energy. How high was it lifted, in metres? (Use g = 10 N/kg.)`, h, `h = GPE ÷ (m × g) = ${E} ÷ ${m * 10} = ${h} m.`);
  };
  const powerCalc = () => {
    const P = 10 * ri(1, 200), t = ri(2, 60), E = P * t, k = ri(0, 3);
    if (k === 0) return num(`A motor transfers ${E} J of energy in ${t} s. What is its power, in watts?`, P, `P = E ÷ t = ${E} ÷ ${t} = ${P} W.`);
    if (k === 1) return num(`A ${P} W heater runs for ${t} s. How much energy does it transfer, in joules?`, E, `E = P × t = ${P} × ${t} = ${E} J.`);
    if (k === 2) return num(`A ${P} W motor transfers ${E} J of energy. How long does it run, in seconds?`, t, `t = E ÷ P = ${E} ÷ ${P} = ${t} s.`);
    const kw = pick([0.5, 1, 1.5, 2, 2.5, 3]), hr = ri(1, 8);
    return num(`A ${kw} kW heater is on for ${hr} hours. How much energy does it use, in kWh?`, kw * hr, `Energy = ${kw} kW × ${hr} h = ${f(kw * hr)} kWh.`);
  };
  const workCalc = () => {
    const F = 5 * ri(1, 40), d = ri(2, 50), W = F * d;
    if (Math.random() < 0.7) return num(`A force of ${F} N pushes a box ${d} m along the floor. How much work is done, in joules?`, W, `Work done = force × distance = ${F} × ${d} = ${W} J.`);
    return num(`${W} J of work is done pushing a box ${d} m. What force was used, in newtons?`, F, `F = W ÷ d = ${W} ÷ ${d} = ${F} N.`);
  };
  const efficiency9 = () => {
    const E = pick([200, 400, 500, 800, 1000, 2000, 5000]), p = 5 * ri(2, 19), u = E * p / 100;
    const dev = pick(['An electric motor', 'A light bulb', 'A car engine', 'A solar panel']);
    if (Math.random() < 0.6) return num(`${dev} takes in ${E} J and transfers ${u} J usefully. What is its efficiency, in %?`, p, `Efficiency = useful ÷ total × 100 = ${u} ÷ ${E} × 100 = ${p}%.`);
    return num(`${dev} takes in ${E} J and is ${p}% efficient. How much energy is transferred usefully, in joules?`, u, `Useful = ${p} ÷ 100 × ${E} = ${u} J.`);
  };
  // [formula, Mr, Ar values given, working]
  const MR = [
    ['H₂O', 18, 'H = 1, O = 16', '2 × 1 + 16'], ['CO₂', 44, 'C = 12, O = 16', '12 + 2 × 16'],
    ['NaCl', 58.5, 'Na = 23, Cl = 35.5', '23 + 35.5'], ['CH₄', 16, 'C = 12, H = 1', '12 + 4 × 1'],
    ['NH₃', 17, 'N = 14, H = 1', '14 + 3 × 1'], ['MgO', 40, 'Mg = 24, O = 16', '24 + 16'],
    ['CaCO₃', 100, 'Ca = 40, C = 12, O = 16', '40 + 12 + 3 × 16'], ['H₂SO₄', 98, 'H = 1, S = 32, O = 16', '2 × 1 + 32 + 4 × 16'],
    ['NaOH', 40, 'Na = 23, O = 16, H = 1', '23 + 16 + 1'], ['HCl', 36.5, 'H = 1, Cl = 35.5', '1 + 35.5'],
    ['C₆H₁₂O₆', 180, 'C = 12, H = 1, O = 16', '6 × 12 + 12 × 1 + 6 × 16'], ['O₂', 32, 'O = 16', '2 × 16'],
    ['MgCl₂', 95, 'Mg = 24, Cl = 35.5', '24 + 2 × 35.5'], ['CaO', 56, 'Ca = 40, O = 16', '40 + 16'],
    ['CuSO₄', 159.5, 'Cu = 63.5, S = 32, O = 16', '63.5 + 32 + 4 × 16'], ['Ca(OH)₂', 74, 'Ca = 40, O = 16, H = 1', '40 + 2 × (16 + 1)'],
    ['C₂H₅OH', 46, 'C = 12, H = 1, O = 16', '2 × 12 + 6 × 1 + 16'], ['Fe₂O₃', 160, 'Fe = 56, O = 16', '2 × 56 + 3 × 16'],
    ['N₂', 28, 'N = 14', '2 × 14'], ['HNO₃', 63, 'H = 1, N = 14, O = 16', '1 + 14 + 3 × 16'],
    ['Na₂CO₃', 106, 'Na = 23, C = 12, O = 16', '2 × 23 + 12 + 3 × 16'], ['Al₂O₃', 102, 'Al = 27, O = 16', '2 × 27 + 3 × 16'],
  ];
  const mrCalc = () => {
    const [fm, mr, ar, w] = pick(MR);
    return num(`Using Ar values ${ar}, what is the relative formula mass (Mr) of ${fm}?`, mr, `Mr of ${fm} = ${w} = ${mr}.`);
  };
  // [element, atomic number, mass number]
  const ATOMS = [['helium', 2, 4], ['lithium', 3, 7], ['beryllium', 4, 9], ['boron', 5, 11], ['carbon', 6, 12], ['carbon', 6, 14],
    ['nitrogen', 7, 14], ['oxygen', 8, 16], ['fluorine', 9, 19], ['neon', 10, 20], ['sodium', 11, 23], ['magnesium', 12, 24],
    ['aluminium', 13, 27], ['silicon', 14, 28], ['phosphorus', 15, 31], ['sulfur', 16, 32], ['chlorine', 17, 35], ['chlorine', 17, 37],
    ['argon', 18, 40], ['potassium', 19, 39], ['calcium', 20, 40], ['iron', 26, 56], ['copper', 29, 63], ['zinc', 30, 64],
    ['silver', 47, 107], ['gold', 79, 197], ['uranium', 92, 238]];
  const atomCalc = () => {
    const [el, Z, A] = pick(ATOMS), N = A - Z, k = ri(0, 3);
    if (k === 0) return num(`An atom of ${el} has atomic number ${Z} and mass number ${A}. How many neutrons does it have?`, N, `Neutrons = mass number − atomic number = ${A} − ${Z} = ${N}.`);
    if (k === 1) return num(`An atom of ${el} has mass number ${A} and ${N} neutrons. How many protons does it have?`, Z, `Protons = ${A} − ${N} = ${Z}.`);
    if (k === 2) return num(`A neutral atom of ${el} has atomic number ${Z}. How many electrons does it have?`, Z, `In a neutral atom, electrons = protons = ${Z}.`);
    return num(`An atom of ${el} has ${Z} protons and ${N} neutrons. What is its mass number?`, A, `Mass number = protons + neutrons = ${Z} + ${N} = ${A}.`);
  };

  // ---------- Grade 7 banks ----------
  const CELLS7 = [
    ["Which part of a cell contains genetic material and controls the cell's activities?", "Nucleus", "Cell membrane", "Cytoplasm", "Vacuole", "The nucleus contains DNA and controls the cell."],
    ["In which part of a plant cell does photosynthesis happen?", "Chloroplast", "Mitochondrion", "Nucleus", "Cell wall", "Chloroplasts contain chlorophyll, which absorbs light for photosynthesis."],
    ["Which part of a cell controls what enters and leaves it?", "Cell membrane", "Cell wall", "Nucleus", "Chloroplast", "The cell membrane is partially permeable and controls what moves in and out."],
    ["Where in a cell does aerobic respiration mainly happen?", "Mitochondria", "Chloroplasts", "Vacuole", "Cell wall", "Mitochondria release energy from glucose by aerobic respiration."],
    ["Which structure is found in plant cells but NOT in animal cells?", "Cell wall", "Cell membrane", "Nucleus", "Mitochondria", "Plant cells have a cellulose cell wall; animal cells do not."],
    ["What is a plant cell wall mainly made of?", "Cellulose", "Starch", "Fat", "Glucose", "Plant cell walls are made of cellulose, which makes them strong."],
    ["Where are proteins made in a cell?", "Ribosomes", "Vacuole", "Cell wall", "Cell membrane", "Ribosomes join amino acids together to make proteins."],
    ["What fills the large permanent vacuole of a plant cell?", "Cell sap", "Chlorophyll", "Air", "Starch grains", "The vacuole holds cell sap, which keeps the cell firm."],
    ["In which jelly-like part of the cell do most chemical reactions happen?", "Cytoplasm", "Nucleus", "Vacuole", "Cell wall", "Most chemical reactions happen in the cytoplasm."],
    ["Which order goes from smallest to largest?", "Cell, tissue, organ, organ system", "Tissue, cell, organ, organ system", "Cell, organ, tissue, organ system", "Organ, tissue, cell, organ system", "Cells make tissues, tissues make organs, organs make organ systems."],
    ["What is a group of similar cells working together called?", "A tissue", "An organ", "An organ system", "An organism", "Similar cells working together form a tissue."],
    ["Which of these is an organ?", "Heart", "Red blood cell", "Nucleus", "Chloroplast", "The heart is an organ made of several tissues."],
    ["Which of these is NOT one of the life processes?", "Burning", "Respiration", "Excretion", "Nutrition", "Life processes include movement, respiration, sensitivity, growth, reproduction, excretion and nutrition."],
    ["Which cell carries oxygen around the body?", "Red blood cell", "White blood cell", "Nerve cell", "Sperm cell", "Red blood cells contain haemoglobin, which carries oxygen."],
    ["Why do root hair cells have a long, thin extension?", "To increase surface area for absorbing water", "To carry out more photosynthesis", "To store starch", "To carry electrical signals", "A larger surface area lets the root take in more water and minerals."],
    ["A microscope has a ×10 eyepiece lens and a ×40 objective lens. What is the total magnification?", "×400", "×50", "×30", "×4", "Total magnification = 10 × 40 = 400."],
    ["Which of these organisms is made of just one cell?", "Amoeba", "Oak tree", "Mushroom", "Earthworm", "An amoeba is a single-celled (unicellular) organism."],
    ["What is diffusion?", "Movement of particles from a high to a low concentration", "Movement of particles from a low to a high concentration", "Movement of water only through a cell wall", "Movement that always needs energy from respiration", "In diffusion, particles spread from high to low concentration."],
    ["Which is the word equation for photosynthesis?", "Carbon dioxide + water → glucose + oxygen", "Glucose + oxygen → carbon dioxide + water", "Oxygen + water → glucose + carbon dioxide", "Glucose + water → oxygen + carbon dioxide", "Plants use light to turn carbon dioxide and water into glucose and oxygen."],
    ["Which is the word equation for aerobic respiration?", "Glucose + oxygen → carbon dioxide + water", "Carbon dioxide + water → glucose + oxygen", "Glucose → oxygen + water", "Oxygen + water → glucose", "Aerobic respiration uses glucose and oxygen and releases carbon dioxide and water."],
    ["Which group of vertebrates has feathers?", "Birds", "Reptiles", "Mammals", "Amphibians", "Only birds have feathers."],
    ["Which of these animals is an invertebrate?", "Snail", "Frog", "Shark", "Snake", "Invertebrates have no backbone; a snail has none."],
    ["Which features are typical of mammals?", "Hair or fur, and they feed young on milk", "Scales, and they lay eggs in water", "Feathers and a beak", "Moist skin and gills as adults", "Mammals have hair or fur and produce milk for their young."],
    ["How is a sperm cell adapted to its job?", "It has a tail to swim", "It has chloroplasts for energy", "It has a cell wall for protection", "It has no nucleus to save space", "The tail lets the sperm swim to the egg."],
    ["Which structure do plant root cells usually NOT have?", "Chloroplasts", "Nucleus", "Cell wall", "Cytoplasm", "Roots are underground with no light, so their cells have no chloroplasts."],
    ["Which kingdom does yeast belong to?", "Fungi", "Plants", "Animals", "Bacteria", "Yeast is a single-celled fungus."],
    ["What do bacterial cells NOT have?", "A nucleus", "A cell membrane", "Cytoplasm", "Ribosomes", "Bacteria have no nucleus; their DNA is loose in the cytoplasm."],
    ["What job do white blood cells do?", "Fight infection", "Carry oxygen", "Carry nerve impulses", "Absorb water", "White blood cells defend the body against pathogens."],
  ];

  const MATTER7 = [
    ["How do particles in a solid move?", "They vibrate about fixed positions", "They move freely at high speed", "They slide past each other", "They do not move at all", "Solid particles are held in place but vibrate."],
    ["Which state has a fixed volume but takes the shape of its container?", "Liquid", "Solid", "Gas", "Plasma", "Liquids keep their volume but flow to fill the container's shape."],
    ["Which state of matter can be squashed (compressed) easily?", "Gas", "Liquid", "Solid", "A metal block", "Gas particles are far apart, so there is space to push them closer."],
    ["What is the change from solid to liquid called?", "Melting", "Freezing", "Condensing", "Evaporating", "Melting turns a solid into a liquid."],
    ["What is the change from gas to liquid called?", "Condensation", "Evaporation", "Melting", "Sublimation", "Condensation turns a gas into a liquid."],
    ["What is it called when a solid turns straight into a gas?", "Sublimation", "Condensation", "Freezing", "Melting", "Sublimation goes from solid to gas without becoming a liquid."],
    ["What is the melting point of pure ice at normal air pressure?", "0 °C", "100 °C", "−10 °C", "32 °C", "Pure ice melts at 0 °C."],
    ["What is the boiling point of pure water at sea level?", "100 °C", "0 °C", "50 °C", "212 °C", "Pure water boils at 100 °C at sea level."],
    ["Why does a gas push on the walls of its container?", "Its particles hit the walls", "Its particles stick to the walls", "Its particles are very heavy", "Its particles grow bigger", "Gas pressure comes from particles colliding with the walls."],
    ["When a substance is heated, what happens to its particles?", "They gain energy and move faster", "They get bigger", "They lose energy", "They stop moving", "Heating gives particles more kinetic energy."],
    ["Why does a metal bar get longer when heated?", "Its particles vibrate more and move slightly further apart", "Its particles get bigger", "New particles are made", "Its particles melt", "The particles stay the same size but take up more space."],
    ["In which state is diffusion fastest?", "Gas", "Liquid", "Solid", "It is the same in all three", "Gas particles move fastest and have most space."],
    ["How is evaporation different from boiling?", "Evaporation happens only at the surface, below the boiling point", "Evaporation happens throughout the liquid", "Evaporation only happens at 100 °C", "Evaporation only happens in solids", "Evaporation is from the surface and can happen at any temperature."],
    ["What is the change from liquid to solid called?", "Freezing", "Melting", "Boiling", "Condensing", "Freezing turns a liquid into a solid."],
    ["In which of these are the particles furthest apart?", "Steam", "Ice", "Liquid water", "Iron", "Steam is a gas, so its particles are far apart."],
    ["What happens to the temperature of a pure substance while it is melting?", "It stays the same", "It rises quickly", "It falls", "It goes up and down", "Energy is used to break bonds, so the temperature stays constant."],
    ["For most substances, which state is the densest?", "Solid", "Liquid", "Gas", "They are all equally dense", "Solid particles are most closely packed."],
    ["How does the smell of perfume spread across a room?", "Diffusion", "Condensation", "Melting", "Freezing", "Perfume particles mix with air particles by diffusion."],
    ["Water droplets form on the outside of a cold glass. What process is this?", "Condensation", "Evaporation", "Melting", "Boiling", "Water vapour in the air cools and condenses on the glass."],
    ["Wet washing dries on a line. What process is this?", "Evaporation", "Condensation", "Freezing", "Sublimation", "Water evaporates from the clothes into the air."],
    ["Dry ice (solid carbon dioxide) turns straight into a gas. What is this called?", "Sublimation", "Melting", "Evaporation", "Condensation", "Solid to gas directly is sublimation."],
    ["How are particles arranged in a liquid?", "Close together but randomly arranged", "In neat, regular rows", "Far apart and spread out", "Not touching and not moving", "Liquid particles touch but can move past each other."],
    ["Which unit do we usually use for temperature in science lessons?", "°C", "kg", "N", "m³", "Temperature is usually measured in degrees Celsius (°C)."],
    ["A block of ice melts in a sealed bag. What happens to its mass?", "It stays the same", "It increases", "It decreases", "It doubles", "Mass is conserved in a change of state."],
    ["Which of these is a gas at room temperature?", "Oxygen", "Iron", "Mercury", "Wax", "Oxygen is a gas at room temperature."],
    ["Which metal is a liquid at room temperature?", "Mercury", "Iron", "Copper", "Aluminium", "Mercury melts at about −39 °C, so it is liquid at room temperature."],
    ["What is the change from liquid to gas at the boiling point called?", "Boiling", "Condensing", "Melting", "Freezing", "Boiling is when a liquid turns to gas throughout, at its boiling point."],
  ];

  const CHEM7 = [
    ["What is an element?", "A substance made of only one type of atom", "Two or more elements chemically joined", "Two substances mixed but not joined", "A substance that dissolves in water", "An element contains only one type of atom."],
    ["What is a compound?", "Two or more elements chemically joined", "A substance made of only one type of atom", "Substances mixed but not chemically joined", "Any liquid", "A compound has different elements chemically bonded."],
    ["Which of these is a mixture?", "Air", "Water", "Oxygen", "Carbon dioxide", "Air is a mixture of gases that are not chemically joined."],
    ["Which of these is an element?", "Iron", "Water", "Salt", "Air", "Iron contains only iron atoms."],
    ["Which of these is a compound?", "Water", "Oxygen", "Air", "Gold", "Water (H₂O) is hydrogen and oxygen chemically joined."],
    ["What is the chemical symbol for sodium?", "Na", "S", "So", "N", "Sodium's symbol Na comes from its Latin name, natrium."],
    ["What is the chemical symbol for iron?", "Fe", "Ir", "I", "F", "Iron's symbol Fe comes from the Latin ferrum."],
    ["What is the chemical symbol for potassium?", "K", "P", "Po", "Pt", "Potassium's symbol K comes from kalium."],
    ["Which element has the symbol Cu?", "Copper", "Calcium", "Carbon", "Chlorine", "Cu comes from the Latin cuprum, meaning copper."],
    ["How would you separate sand from water?", "Filtration", "Distillation", "Chromatography", "Using a magnet", "Insoluble sand is caught by the filter paper."],
    ["How would you get solid salt from salt water?", "Evaporation", "Filtration", "Using a magnet", "Chromatography", "Evaporating the water leaves the salt behind."],
    ["How would you separate the different colours in an ink?", "Chromatography", "Filtration", "Evaporation", "Using a magnet", "Chromatography separates dyes as they move up the paper."],
    ["How would you get pure water from sea water?", "Distillation", "Filtration", "Chromatography", "Using a magnet", "Distillation boils the water and condenses the steam, leaving the salt behind."],
    ["How would you separate iron filings from sulfur powder?", "Using a magnet", "Filtration", "Distillation", "Chromatography", "Iron is magnetic; sulfur is not."],
    ["In salt water, what is the salt called?", "The solute", "The solvent", "The solution", "The filtrate", "The solute is the substance that dissolves."],
    ["In salt water, what is the water called?", "The solvent", "The solute", "The residue", "The filtrate", "The solvent is the liquid that does the dissolving."],
    ["What is the pH of a neutral solution?", "7", "0", "1", "14", "Neutral solutions such as pure water have pH 7."],
    ["A solution has pH 2. What is it?", "A strong acid", "A weak alkali", "Neutral", "A strong alkali", "pH values well below 7 are strongly acidic."],
    ["A solution has pH 13. What is it?", "A strong alkali", "A strong acid", "A weak acid", "Neutral", "pH values well above 7 are strongly alkaline."],
    ["What colour does universal indicator turn in a strong acid?", "Red", "Purple", "Green", "Blue", "Strong acids turn universal indicator red."],
    ["What colour does universal indicator turn in a neutral solution?", "Green", "Red", "Purple", "Orange", "Neutral (pH 7) gives green."],
    ["What is the reaction between an acid and an alkali called?", "Neutralisation", "Combustion", "Distillation", "Corrosion", "Acid + alkali → salt + water is neutralisation."],
    ["Which acid is found in your stomach?", "Hydrochloric acid", "Sulfuric acid", "Citric acid", "Nitric acid", "The stomach makes hydrochloric acid."],
    ["Lemon juice turns blue litmus paper red. What does this show?", "It is acidic", "It is alkaline", "It is neutral", "It is a metal", "Acids turn blue litmus red."],
    ["Which of these is an alkali?", "Sodium hydroxide", "Hydrochloric acid", "Vinegar", "Pure water", "Sodium hydroxide solution is a strong alkali."],
    ["Which gas is made when a metal such as magnesium reacts with an acid?", "Hydrogen", "Oxygen", "Carbon dioxide", "Nitrogen", "Metal + acid → salt + hydrogen."],
    ["What is the test for hydrogen gas?", "A lit splint gives a squeaky pop", "It relights a glowing splint", "It turns limewater milky", "It turns blue litmus red", "Hydrogen burns with a squeaky pop."],
    ["Which property do most metals have?", "They conduct electricity well", "They are brittle", "They are gases at room temperature", "They are poor conductors of heat", "Metals are good conductors of electricity and heat."],
    ["What is the test for oxygen gas?", "It relights a glowing splint", "A lit splint gives a squeaky pop", "It turns limewater milky", "It turns universal indicator purple", "Oxygen relights a glowing splint."],
  ];

  const FORCES7 = [
    ["What is the unit of force?", "Newton (N)", "Kilogram (kg)", "Joule (J)", "Metre (m)", "Forces are measured in newtons."],
    ["Which instrument measures force?", "Newton meter", "Thermometer", "Stopwatch", "Measuring cylinder", "A newton meter (force meter) measures force."],
    ["What is weight?", "The force of gravity on an object", "The amount of matter in an object", "The space an object takes up", "How fast an object moves", "Weight is a force, measured in newtons."],
    ["What is the unit of mass?", "Kilogram (kg)", "Newton (N)", "Metre (m)", "Litre (l)", "Mass is measured in kilograms."],
    ["An astronaut travels to the Moon. What happens to their mass?", "It stays the same", "It decreases", "It increases", "It becomes zero", "Mass is the amount of matter, which does not change."],
    ["An astronaut travels to the Moon. What happens to their weight?", "It decreases", "It stays the same", "It increases", "It becomes zero", "The Moon's gravity is weaker, so weight is less."],
    ["Which force acts against motion when two surfaces rub together?", "Friction", "Gravity", "Magnetism", "Upthrust", "Friction opposes motion between surfaces."],
    ["Which force slows down a falling parachutist?", "Air resistance", "Weight", "Magnetism", "Static electricity", "The parachute greatly increases air resistance."],
    ["What is the upward force from water that helps a boat float?", "Upthrust", "Friction", "Weight", "Air resistance", "Water pushes up on a floating object with upthrust."],
    ["The forces on a still object are balanced. What happens to it?", "It stays still", "It speeds up", "It starts moving", "It changes direction", "Balanced forces do not change an object's motion."],
    ["The forces on a moving car are balanced. What happens to it?", "It keeps moving at a steady speed in a straight line", "It slows down and stops", "It speeds up", "It stops immediately", "Balanced forces mean no change in speed or direction."],
    ["A 20 N force pushes right and a 5 N force pushes left. What is the resultant force?", "15 N to the right", "25 N to the right", "15 N to the left", "4 N to the right", "20 − 5 = 15 N, in the direction of the bigger force."],
    ["A 30 N force acts upwards and a 30 N force acts downwards. What is the resultant force?", "0 N", "60 N upwards", "30 N downwards", "60 N downwards", "Equal and opposite forces cancel, so the resultant is 0 N."],
    ["How do you calculate speed?", "Distance ÷ time", "Time ÷ distance", "Distance × time", "Distance + time", "Speed = distance ÷ time."],
    ["What is the SI unit of speed?", "m/s", "km", "s", "N", "Speed is measured in metres per second (m/s)."],
    ["On a distance–time graph, what does a flat horizontal line mean?", "The object is not moving", "Constant speed", "Speeding up", "Slowing down", "Distance is not changing, so the object is still."],
    ["On a distance–time graph, what does a steeper straight line show?", "A faster speed", "A slower speed", "The object is stopped", "The object is going backwards", "A steeper gradient means more distance each second."],
    ["Why are racing cars streamlined?", "To reduce air resistance", "To increase weight", "To increase friction with the air", "To increase upthrust", "A streamlined shape lets air flow past easily."],
    ["A heavier mass is hung on a spring (below its limit). What happens?", "It stretches more", "It stretches less", "It stays the same length", "It gets shorter", "A bigger force stretches the spring more."],
    ["Roughly what is the gravitational field strength on Earth?", "10 N/kg", "1 N/kg", "100 N/kg", "1.6 N/kg", "On Earth g is about 9.8 N/kg, roughly 10 N/kg."],
    ["What is the weight of a 5 kg bag on Earth? (Use g = 10 N/kg.)", "50 N", "5 N", "0.5 N", "500 N", "Weight = 5 × 10 = 50 N."],
    ["Why do snowshoes stop you sinking into snow?", "They spread your weight over a larger area, lowering pressure", "They make you lighter", "They increase the pressure on the snow", "They increase friction with the air", "Larger area means lower pressure."],
    ["Which material is attracted to a magnet?", "Iron", "Copper", "Aluminium", "Plastic", "Iron is a magnetic material."],
    ["What happens when two north poles of magnets are brought together?", "They repel", "They attract", "Nothing happens", "They stick together", "Like poles repel."],
    ["Which of these is a non-contact force?", "Gravity", "Friction", "Air resistance", "Tension", "Gravity acts without the objects touching."],
    ["Which of these reduces friction?", "Oil", "Sand", "Rough tyres", "Brake pads", "Oil is a lubricant that lets surfaces slide easily."],
    ["On a force diagram, what does a longer arrow show?", "A bigger force", "A smaller force", "A heavier object", "A faster object", "Arrow length shows the size of the force."],
  ];

  const ENERGY7 = [
    ["What is the unit of energy?", "Joule (J)", "Newton (N)", "Watt (W)", "Kilogram (kg)", "Energy is measured in joules."],
    ["What does the law of conservation of energy say?", "Energy cannot be created or destroyed, only transferred", "Energy is always destroyed when used", "Machines can create energy", "Energy can only be stored as heat", "The total energy always stays the same."],
    ["Food and batteries store energy in which store?", "Chemical", "Kinetic", "Gravitational potential", "Elastic potential", "Food and batteries have chemical energy stores."],
    ["A moving football has energy in which store?", "Kinetic", "Chemical", "Elastic potential", "Nuclear", "Moving objects have a kinetic energy store."],
    ["A stretched rubber band has energy in which store?", "Elastic potential", "Kinetic", "Chemical", "Thermal", "Stretched or squashed objects store elastic potential energy."],
    ["A book on a high shelf has energy in which store?", "Gravitational potential", "Kinetic", "Elastic potential", "Chemical", "Raised objects store gravitational potential energy."],
    ["Which energy resource is renewable?", "Solar", "Coal", "Oil", "Natural gas", "Sunlight will not run out, so solar is renewable."],
    ["Which energy resource is non-renewable?", "Natural gas", "Wind", "Hydroelectric", "Geothermal", "Natural gas is a fossil fuel and will run out."],
    ["Burning fossil fuels releases which gas linked to climate change?", "Carbon dioxide", "Oxygen", "Nitrogen", "Helium", "Burning fossil fuels produces carbon dioxide, a greenhouse gas."],
    ["How does heat travel along a metal spoon in hot soup?", "Conduction", "Convection", "Radiation", "Evaporation", "Heat passes through solids by conduction."],
    ["How does heat from the Sun reach Earth through space?", "Radiation", "Conduction", "Convection", "Sound waves", "Only radiation can travel through the vacuum of space."],
    ["Warm air rises and cool air sinks in a room. What is this heat transfer called?", "Convection", "Conduction", "Radiation", "Insulation", "Convection currents move heat in liquids and gases."],
    ["Which of these is the best thermal insulator?", "Wool", "Copper", "Iron", "Aluminium", "Wool traps air and is a poor conductor of heat."],
    ["Where does most of the wasted energy from a machine usually go?", "Heating the surroundings", "It is destroyed", "Back into the fuel", "Into making new matter", "Wasted energy usually spreads out as heat."],
    ["In a battery-powered torch, which store does the energy start in?", "Chemical", "Kinetic", "Nuclear", "Elastic potential", "The battery has a chemical energy store."],
    ["How many joules are in 1 kilojoule (kJ)?", "1000", "100", "10", "1 000 000", "Kilo means 1000."],
    ["Where does almost all the energy in food chains first come from?", "The Sun", "The soil", "Water", "The air", "Plants capture light energy from the Sun."],
    ["A wind turbine transfers energy from the wind's kinetic store mainly into what?", "Electrical energy", "Chemical energy", "Nuclear energy", "Elastic energy", "The turbine drives a generator to make electricity."],
    ["Which surface absorbs heat radiation best?", "Dull black", "Shiny silver", "Shiny white", "Matt white", "Dark, dull surfaces are the best absorbers of infrared."],
    ["Water held behind a dam has energy in which store?", "Gravitational potential", "Chemical", "Nuclear", "Elastic potential", "Raised water has a gravitational potential energy store."],
    ["What does it mean if a device is more efficient?", "More of its input energy is transferred usefully", "It uses more energy", "It creates extra energy", "It gets hotter", "Efficient devices waste less energy."],
    ["Why can no device be more than 100% efficient?", "Energy cannot be created", "Energy is always destroyed", "Devices are too small", "Electricity is too expensive", "Useful output can never be more than the energy put in."],
    ["A solar panel mainly transfers light energy into what?", "Electrical energy", "Chemical energy", "Kinetic energy", "Sound energy", "Solar cells turn light into electricity."],
    ["In a vacuum flask, which part stops conduction and convection?", "The vacuum gap", "The shiny walls", "The plastic cup", "The handle", "Conduction and convection need particles, so a vacuum stops them."],
    ["You heat a pan of water. Which energy store increases?", "Thermal", "Elastic potential", "Gravitational potential", "Nuclear", "Heating increases the thermal energy store."],
    ["Why do houses have loft insulation?", "To reduce heat loss through the roof", "To let more heat escape", "To make the house heavier", "To let in more sunlight", "Insulation traps air and slows heat loss."],
  ];

  const ECO7 = [
    ["In a food chain, what is a producer?", "An organism that makes its own food", "An animal that eats plants", "An animal that eats other animals", "An organism that breaks down dead material", "Producers, usually plants, make food by photosynthesis."],
    ["What is a herbivore?", "An animal that eats only plants", "An animal that eats only animals", "An animal that eats plants and animals", "A plant that makes its own food", "Herbivores eat plants."],
    ["What is a carnivore?", "An animal that eats only other animals", "An animal that eats only plants", "An organism that makes its own food", "An organism that breaks down dead material", "Carnivores eat meat."],
    ["What is an omnivore?", "An animal that eats both plants and animals", "An animal that eats only plants", "An animal that eats only animals", "A plant that eats insects", "Omnivores eat plants and animals."],
    ["What do the arrows in a food chain show?", "The direction energy flows", "Which animal is bigger", "Where each animal lives", "The order animals were born", "Arrows point from the food to the eater, showing energy flow."],
    ["In grass → rabbit → fox, which is the primary consumer?", "Rabbit", "Grass", "Fox", "The Sun", "The primary consumer eats the producer."],
    ["In grass → grasshopper → frog → snake, which is the secondary consumer?", "Frog", "Grasshopper", "Snake", "Grass", "The secondary consumer eats the primary consumer."],
    ["In grass → grasshopper → frog → snake, which is the producer?", "Grass", "Grasshopper", "Frog", "Snake", "Grass makes its own food by photosynthesis."],
    ["Which organisms break down dead plants and animals?", "Decomposers", "Producers", "Herbivores", "Carnivores", "Decomposers such as bacteria and fungi break down dead material."],
    ["What is a habitat?", "The place where an organism lives", "All the organisms of one species", "What an animal eats", "A group of similar cells", "A habitat is where an organism lives."],
    ["What is a population?", "All the organisms of one species in an area", "All the species in an area", "The place where an organism lives", "A single organism", "A population is one species in one area."],
    ["What is a community?", "All the populations of different species in an area", "All the organisms of one species", "The non-living parts of a habitat", "A single food chain", "A community is all the living things in an area."],
    ["What is an ecosystem?", "A community of organisms and their non-living environment", "Just the animals in an area", "Just the plants in an area", "One food chain", "An ecosystem includes both living and non-living parts."],
    ["In grass → rabbit → fox, all the foxes die. What happens to the rabbits at first?", "They increase", "They decrease", "They stay the same", "They become carnivores", "With no predators, more rabbits survive."],
    ["Roughly what percentage of energy passes from one level of a food chain to the next?", "10%", "50%", "90%", "100%", "Most energy is lost, so only about 10% is passed on."],
    ["Why do food chains rarely have more than five levels?", "Energy is lost at each level", "Animals run out of space", "Plants stop growing", "There are not enough decomposers", "So little energy is left that it cannot support more levels."],
    ["What is a food web?", "Many food chains linked together", "A single food chain", "A spider's home", "A list of producers", "A food web shows how food chains connect."],
    ["Why do polar bears have thick fur and a layer of fat?", "To keep warm in the cold", "To swim faster", "To find food by smell", "To stay cool", "Fur and fat insulate against the cold."],
    ["Why do cacti have spines instead of broad leaves?", "To reduce water loss", "To absorb more light", "To attract insects", "To make more food", "Spines have a small surface area, so less water evaporates."],
    ["Which of these do plants compete for?", "Light", "Prey", "Nesting sites", "Food from other animals", "Plants compete for light, water, space and minerals."],
    ["Which of these is an abiotic (non-living) factor?", "Temperature", "Predators", "Disease", "Competition", "Temperature is a non-living factor."],
    ["Which of these is a biotic (living) factor?", "Predators", "Temperature", "Light intensity", "Soil pH", "Predators are living things."],
    ["What is at the bottom of a pyramid of numbers?", "Producers", "Top predators", "Decomposers", "Secondary consumers", "Producers form the base of the pyramid."],
    ["What is a quadrat used for?", "Estimating the number of plants in an area", "Measuring temperature", "Catching flying insects", "Measuring rainfall", "A quadrat is a square frame placed on the ground to sample organisms."],
    ["What does biodiversity mean?", "The variety of living things in an area", "The number of animals of one species", "The weight of all the plants", "How fast plants grow", "Biodiversity is the range of different species."],
    ["An owl eats mice. What is the mouse?", "Prey", "Predator", "Producer", "Decomposer", "The animal that is eaten is the prey."],
    ["Which animal is an important pollinator?", "Bee", "Earthworm", "Snail", "Spider", "Bees carry pollen from flower to flower."],
  ];

  const SPACE7 = [
    ["How long does Earth take to orbit the Sun?", "About 365 days", "24 hours", "About 28 days", "About 7 days", "One orbit of the Sun is one year."],
    ["How long does Earth take to spin once on its axis?", "About 24 hours", "About 365 days", "About 28 days", "About 1 hour", "One spin of the Earth is one day."],
    ["What causes day and night?", "Earth spinning on its axis", "Earth orbiting the Sun", "The Moon blocking the Sun", "The Sun orbiting Earth", "As Earth spins, each place faces towards and away from the Sun."],
    ["What causes the seasons?", "The tilt of Earth's axis", "Earth's distance from the Sun changing", "The Moon's phases", "Clouds blocking the Sun", "The tilt changes how directly sunlight hits each hemisphere."],
    ["Roughly how long is it from one full moon to the next?", "About a month", "About a day", "About a week", "About a year", "The Moon's phases repeat about every 29.5 days."],
    ["Why can we see the Moon?", "It reflects light from the Sun", "It makes its own light", "It reflects light from Earth's cities", "It is very hot and glows", "The Moon is not a light source; it reflects sunlight."],
    ["Which planet is closest to the Sun?", "Mercury", "Venus", "Earth", "Mars", "Mercury is the innermost planet."],
    ["Which is the largest planet in the Solar System?", "Jupiter", "Saturn", "Earth", "Neptune", "Jupiter is the biggest planet."],
    ["Which planet is called the Red Planet?", "Mars", "Venus", "Jupiter", "Mercury", "Mars looks red because of iron oxide (rust) in its soil."],
    ["Which planet is famous for its large, bright rings?", "Saturn", "Mars", "Venus", "Mercury", "Saturn has the most visible ring system."],
    ["How many planets are in our Solar System?", "8", "9", "7", "10", "There are eight planets; Pluto is a dwarf planet."],
    ["What is the Sun?", "A star", "A planet", "A moon", "A galaxy", "The Sun is a star at the centre of the Solar System."],
    ["Which planet has the hottest surface?", "Venus", "Mercury", "Mars", "Jupiter", "Venus's thick carbon dioxide atmosphere traps heat."],
    ["What is the name of our galaxy?", "The Milky Way", "Andromeda", "The Solar System", "Orion", "Our Solar System is in the Milky Way galaxy."],
    ["What is a light year?", "The distance light travels in a year", "The time light takes to reach Earth", "A year on another planet", "How bright a star is", "A light year is a distance, not a time."],
    ["What happens in a solar eclipse?", "The Moon passes between the Sun and Earth", "Earth passes between the Sun and Moon", "The Sun passes between Earth and Moon", "Clouds cover the Sun", "The Moon blocks the Sun's light."],
    ["What happens in a lunar eclipse?", "Earth passes between the Sun and Moon", "The Moon passes between the Sun and Earth", "The Moon stops reflecting light", "The Sun goes out", "Earth's shadow falls on the Moon."],
    ["Which force keeps the planets in orbit around the Sun?", "Gravity", "Magnetism", "Friction", "Air resistance", "The Sun's gravity pulls the planets into orbit."],
    ["What mainly causes the tides in the sea?", "The Moon's gravity", "The wind", "Earth's magnetic field", "Rain", "The Moon's gravity pulls on the oceans."],
    ["During summer in the Northern Hemisphere, how is Earth tilted?", "The Northern Hemisphere is tilted towards the Sun", "The Northern Hemisphere is tilted away from the Sun", "Earth is not tilted", "The Southern Hemisphere is tilted towards the Sun", "Tilting towards the Sun gives longer days and more direct sunlight."],
    ["What is the outermost layer of Earth called?", "Crust", "Mantle", "Outer core", "Inner core", "The crust is the thin rocky outer layer."],
    ["How do igneous rocks form?", "From cooled magma or lava", "From layers of sediment pressed together", "From rocks changed by heat and pressure", "From shells only", "Igneous rocks form when molten rock cools."],
    ["Which of these is a sedimentary rock?", "Sandstone", "Granite", "Marble", "Basalt", "Sandstone forms from layers of sand pressed together."],
    ["Which of these is a metamorphic rock?", "Marble", "Granite", "Sandstone", "Limestone", "Marble forms when limestone is changed by heat and pressure."],
    ["Roughly how long does sunlight take to reach Earth?", "About 8 minutes", "About 8 seconds", "About 8 hours", "It arrives instantly", "Light takes about 8 minutes to travel 150 million km."],
    ["Which of these is a dwarf planet?", "Pluto", "Mars", "Neptune", "The Moon", "Pluto was reclassified as a dwarf planet in 2006."],
    ["Which of these is closest to Earth?", "The Moon", "Mars", "The Sun", "Venus", "The Moon is about 384 000 km away, far closer than any planet."],
  ];

  const METHOD7 = [
    ["In an experiment, what is the independent variable?", "The variable you change", "The variable you measure", "A variable you keep the same", "The result of the experiment", "You choose and change the independent variable."],
    ["In an experiment, what is the dependent variable?", "The variable you measure", "The variable you change", "A variable you keep the same", "The equipment you use", "The dependent variable is measured to see the effect."],
    ["What are control variables?", "Variables you keep the same", "Variables you change", "Variables you measure", "Variables you ignore", "Keeping them the same makes the test fair."],
    ["What makes a test fair?", "Changing only one variable at a time", "Changing all the variables at once", "Doing it as fast as possible", "Using the most expensive equipment", "Only the independent variable should change."],
    ["You test how water temperature affects how fast sugar dissolves. What is the independent variable?", "Water temperature", "Time to dissolve", "Mass of sugar", "Volume of water", "Temperature is what you deliberately change."],
    ["You test how water temperature affects how fast sugar dissolves. What is the dependent variable?", "Time for the sugar to dissolve", "Water temperature", "Mass of sugar", "Type of beaker", "You measure the time taken to dissolve."],
    ["You test how water temperature affects how fast sugar dissolves. Which is a control variable?", "Mass of sugar", "Water temperature", "Time to dissolve", "The result", "The mass of sugar must stay the same."],
    ["Why do scientists repeat measurements?", "To spot anomalies and calculate a more reliable mean", "To make the experiment take longer", "To change the independent variable", "To use up the chemicals", "Repeats help check results and improve reliability."],
    ["What is an anomalous result?", "A result that does not fit the pattern", "The most accurate result", "The first result", "The mean of the results", "Anomalies stand out from the rest of the data."],
    ["What is a hypothesis?", "A testable prediction with a scientific reason", "A table of results", "A list of equipment", "The final conclusion", "A hypothesis predicts what will happen and why."],
    ["What is the SI unit of length?", "Metre", "Centimetre", "Kilogram", "Inch", "The metre (m) is the SI unit of length."],
    ["What is the SI unit of time?", "Second", "Minute", "Hour", "Day", "The second (s) is the SI unit of time."],
    ["Which equipment measures the volume of a liquid accurately?", "Measuring cylinder", "Beaker", "Thermometer", "Balance", "A measuring cylinder has fine scale markings."],
    ["Which equipment measures mass?", "Balance", "Measuring cylinder", "Ruler", "Thermometer", "A balance (scales) measures mass."],
    ["How should you read the volume in a measuring cylinder?", "At eye level, from the bottom of the meniscus", "From above, at the top of the meniscus", "From below the cylinder", "At the top of the cylinder", "Read at eye level from the bottom of the curve."],
    ["Which graph is best when both variables are continuous numbers?", "Line graph", "Bar chart", "Pie chart", "Pictogram", "Line graphs show continuous data."],
    ["On a graph, which axis is the independent variable usually plotted on?", "The x-axis (horizontal)", "The y-axis (vertical)", "Either, it does not matter", "Neither, it goes in the title", "Independent variable goes on the x-axis."],
    ["Why should you wear safety goggles when heating chemicals?", "To protect your eyes from splashes", "To see the colours better", "To keep your face warm", "To read the thermometer", "Goggles protect eyes from hot or harmful liquids."],
    ["What does a flammable hazard symbol warn you about?", "It catches fire easily", "It is poisonous", "It corrodes skin", "It is radioactive", "Flammable substances ignite easily."],
    ["What does a corrosive hazard symbol warn you about?", "It can destroy skin and materials", "It catches fire easily", "It is radioactive", "It explodes when dropped", "Corrosive substances attack skin, eyes and metals."],
    ["Which is the most precise way to measure a short length?", "A ruler marked in millimetres", "A ruler marked in centimetres", "A metre stick marked every 10 cm", "Pacing it out with your feet", "Smaller divisions give more precise readings."],
    ["How many metres are in 1 kilometre?", "1000", "100", "10", "10 000", "Kilo means 1000."],
    ["How many millilitres are in 1 litre?", "1000", "100", "10", "500", "1 litre = 1000 ml."],
    ["What is the mean of 4, 6 and 8?", "6", "18", "4", "8", "Mean = (4 + 6 + 8) ÷ 3 = 6."],
    ["What is the range of a set of results?", "Largest value minus smallest value", "The middle value", "The most common value", "The total of all the values", "Range = largest − smallest."],
    ["A balance shows 0.2 g with nothing on it. What should you do?", "Reset it to zero before measuring", "Ignore it", "Add 0.2 g to every reading", "Use a bigger mass", "Zeroing (taring) removes the error."],
    ["Which Bunsen burner flame is the safety flame?", "Yellow flame, air hole closed", "Blue flame, air hole open", "Roaring blue flame", "No flame with the gas on", "The yellow flame is easy to see, so it is the safety flame."],
    ["What should a conclusion do?", "Say what the results show and link to the hypothesis", "List the equipment", "Repeat the method", "Give only the raw data", "A conclusion explains what was found."],
  ];

  // ---------- Grade 9 banks ----------
  const GEN9 = [
    ["What is the shape of a DNA molecule?", "Double helix", "Single straight strand", "Triple spiral", "Circle of beads", "DNA is two strands twisted into a double helix."],
    ["What is a gene?", "A section of DNA that codes for a protein", "A whole chromosome", "A type of cell", "A pair of alleles", "Genes are short sections of DNA."],
    ["How many chromosomes are in a normal human body cell?", "46", "23", "92", "44", "Body cells have 23 pairs, so 46 chromosomes."],
    ["How many chromosomes are in a human egg or sperm cell?", "23", "46", "92", "12", "Gametes have half the number, 23."],
    ["What does mitosis produce?", "Two genetically identical cells", "Four genetically different cells", "Gametes", "One cell with double the DNA", "Mitosis is for growth and repair and makes identical cells."],
    ["What does meiosis produce?", "Four genetically different gametes", "Two identical body cells", "One large cell", "Four identical body cells", "Meiosis makes sex cells with half the chromosomes."],
    ["What is an allele?", "A different version of the same gene", "A type of chromosome", "A sex cell", "A protein made by a gene", "Alleles are alternative forms of a gene."],
    ["What is a dominant allele?", "One that shows its effect even if only one copy is present", "One that only shows with two copies", "One that is always harmful", "One found only in males", "A dominant allele is expressed in a heterozygote."],
    ["Which genotype is heterozygous?", "Bb", "BB", "bb", "BBbb", "Heterozygous means two different alleles."],
    ["Parents Bb and bb have a child. What is the chance the child is bb?", "50%", "25%", "75%", "0%", "Crosses give Bb, Bb, bb, bb, so 2 out of 4."],
    ["Parents Bb and Bb have a child. What is the chance the child is bb?", "25%", "50%", "75%", "100%", "Crosses give BB, Bb, Bb, bb, so 1 out of 4."],
    ["Parents Bb and Bb have a child. What is the chance it shows the dominant trait?", "75%", "25%", "50%", "100%", "BB, Bb and Bb show the dominant trait: 3 out of 4."],
    ["Parents BB and bb have a child. What is the chance it shows the dominant trait?", "100%", "50%", "75%", "25%", "Every child is Bb, so all show the dominant trait."],
    ["Which pair of sex chromosomes does a typical human male have?", "XY", "XX", "YY", "XO", "Males are usually XY and females XX."],
    ["What is the chance that a baby will be a boy?", "50%", "25%", "75%", "100%", "Half the sperm carry X and half carry Y."],
    ["What is a phenotype?", "The characteristics you can observe", "The alleles an organism has", "A type of chromosome", "A mutation", "Phenotype is what the organism looks like or how it works."],
    ["What is a genotype?", "The combination of alleles an organism has", "The features you can see", "The number of chromosomes", "The shape of DNA", "Genotype is the genetic make-up, such as Bb."],
    ["What is a mutation?", "A change in the DNA sequence", "A type of cell division", "A dominant allele", "A healthy gene", "Mutations are random changes in DNA."],
    ["In DNA, which base pairs with adenine (A)?", "Thymine (T)", "Cytosine (C)", "Guanine (G)", "Adenine (A)", "A always pairs with T."],
    ["In DNA, which base pairs with cytosine (C)?", "Guanine (G)", "Thymine (T)", "Adenine (A)", "Cytosine (C)", "C always pairs with G."],
    ["Where is most of the DNA found in a human cell?", "In the nucleus", "In the cell membrane", "In the cytoplasm", "In the ribosomes", "Chromosomes are in the nucleus."],
    ["Which of these is caused only by the environment?", "A scar", "Eye colour", "Blood group", "Natural hair colour", "Scars come from injuries, not genes."],
    ["Who proposed the theory of evolution by natural selection?", "Charles Darwin", "Gregor Mendel", "Isaac Newton", "Marie Curie", "Darwin published On the Origin of Species in 1859."],
    ["Gregor Mendel did experiments on which organism to study inheritance?", "Pea plants", "Fruit flies", "Mice", "Bacteria", "Mendel bred pea plants and found patterns of inheritance."],
    ["Which statement best describes natural selection?", "Better-adapted organisms survive and pass on their alleles", "Organisms change because they want to", "All organisms survive equally", "Animals choose their own genes", "Individuals with helpful variations survive and breed more."],
    ["What are stem cells?", "Unspecialised cells that can become other cell types", "Cells found only in plant stems", "Fully specialised nerve cells", "Cells with no nucleus", "Stem cells can differentiate into many types of cell."],
    ["Why do muscle cells contain many mitochondria?", "They need lots of energy from respiration", "They need to make lots of DNA", "They photosynthesise", "They store fat", "Mitochondria release energy for contraction."],
    ["What is cell differentiation?", "When a cell becomes specialised for a job", "When a cell divides into two", "When DNA is copied", "When a cell dies", "Differentiation gives cells special structures for their function."],
  ];

  const BODY9 = [
    ["Which chamber of the heart pumps oxygenated blood to the body?", "Left ventricle", "Right ventricle", "Left atrium", "Right atrium", "The left ventricle has the thickest wall and pumps blood around the body."],
    ["Which blood vessels carry blood away from the heart?", "Arteries", "Veins", "Capillaries", "Valves", "Arteries carry blood away at high pressure."],
    ["Which way do veins carry blood?", "Towards the heart", "Away from the heart", "Only to the lungs", "Only to the brain", "Veins return blood to the heart."],
    ["Why do capillaries have walls only one cell thick?", "So substances can diffuse in and out easily", "To withstand high pressure", "To stop blood flowing backwards", "To store blood", "Thin walls give a short diffusion distance."],
    ["Where does gas exchange happen in the lungs?", "Alveoli", "Trachea", "Bronchi", "Diaphragm", "Oxygen and carbon dioxide diffuse across the alveoli walls."],
    ["Which substance in red blood cells carries oxygen?", "Haemoglobin", "Insulin", "Amylase", "Plasma", "Haemoglobin binds to oxygen."],
    ["What do platelets do?", "Help blood to clot", "Carry oxygen", "Make antibodies", "Digest food", "Platelets help form clots at wounds."],
    ["What does the enzyme amylase break down?", "Starch into sugars", "Proteins into amino acids", "Fats into fatty acids", "Sugars into starch", "Amylase digests starch."],
    ["What does protease break down?", "Proteins into amino acids", "Starch into sugars", "Fats into fatty acids and glycerol", "Glucose into water", "Proteases digest proteins."],
    ["What does lipase break down?", "Fats into fatty acids and glycerol", "Starch into sugars", "Proteins into amino acids", "Vitamins into minerals", "Lipase digests lipids (fats)."],
    ["Where is most digested food absorbed into the blood?", "Small intestine", "Stomach", "Large intestine", "Oesophagus", "The small intestine has villi for absorption."],
    ["What do villi in the small intestine do?", "Increase the surface area for absorption", "Make stomach acid", "Store bile", "Push food along by gravity", "Villi give a huge surface area."],
    ["Which organ makes bile?", "Liver", "Gall bladder", "Stomach", "Pancreas", "Bile is made in the liver and stored in the gall bladder."],
    ["Why does the stomach make hydrochloric acid?", "To kill microorganisms and give the best pH for stomach enzymes", "To digest fat", "To absorb water", "To make bile", "Acid kills bacteria and suits the protease pepsin."],
    ["What is the main job of the kidneys?", "To filter the blood and make urine", "To pump blood", "To digest food", "To exchange gases", "Kidneys remove urea and excess water from the blood."],
    ["Which neurone carries impulses from receptors to the central nervous system?", "Sensory neurone", "Motor neurone", "Relay neurone", "Effector neurone", "Sensory neurones carry information to the CNS."],
    ["What makes up the central nervous system?", "Brain and spinal cord", "Heart and lungs", "Nerves in the arms and legs", "Eyes and ears", "The CNS is the brain and spinal cord."],
    ["Which is an example of a reflex action?", "Pulling your hand away from a hot object", "Choosing what to eat", "Writing your name", "Reading a book", "Reflexes are fast and automatic."],
    ["How are hormones carried around the body?", "In the blood", "Along nerves", "In the lymph only", "Through the air in the lungs", "Endocrine glands release hormones into the blood."],
    ["Which organ releases insulin?", "Pancreas", "Liver", "Kidney", "Stomach", "Insulin from the pancreas lowers blood glucose."],
    ["What does insulin do?", "Lowers blood glucose levels", "Raises blood glucose levels", "Speeds up the heart", "Digests protein", "Insulin helps cells take in glucose."],
    ["Which hormone prepares the body for fight or flight?", "Adrenaline", "Insulin", "Oestrogen", "Thyroxine", "Adrenaline raises heart rate and breathing rate."],
    ["What happens to the diaphragm when you breathe in?", "It contracts and flattens", "It relaxes and domes upwards", "It stays still", "It moves into the chest", "This increases chest volume, so air flows in."],
    ["Which part of the skeleton protects the brain?", "Skull", "Ribs", "Pelvis", "Femur", "The skull surrounds the brain."],
    ["When the biceps contracts to bend the arm, what does the triceps do?", "Relaxes", "Contracts too", "Gets longer by growing", "Pulls the arm straight", "Biceps and triceps are an antagonistic pair."],
    ["Why don't antibiotics cure a cold?", "Colds are caused by viruses", "Colds are caused by bacteria", "Antibiotics only work on fungi", "Colds are not infections", "Antibiotics kill bacteria, not viruses."],
    ["How does a vaccine protect you?", "It makes white blood cells produce antibodies and memory cells", "It kills all bacteria in the body", "It is an antibiotic", "It stops you from breathing in germs", "Your immune system remembers the antigen."],
    ["Where does the right side of the heart pump blood to?", "The lungs", "The body", "The brain only", "The kidneys only", "The right ventricle sends deoxygenated blood to the lungs."],
    ["What stops blood flowing backwards in the heart and veins?", "Valves", "Platelets", "Capillaries", "Alveoli", "Valves close to prevent backflow."],
  ];

  const ATOMS9 = [
    ["Which subatomic particle has a positive charge?", "Proton", "Electron", "Neutron", "Nucleus", "Protons are +1, electrons −1, neutrons 0."],
    ["Which subatomic particle has a negative charge?", "Electron", "Proton", "Neutron", "Ion", "Electrons have a charge of −1."],
    ["Which subatomic particle has no charge?", "Neutron", "Proton", "Electron", "Ion", "Neutrons are neutral."],
    ["Where is almost all the mass of an atom?", "In the nucleus", "In the electron shells", "Spread evenly through the atom", "In the empty space", "Protons and neutrons are in the nucleus."],
    ["What does the atomic number tell you?", "The number of protons", "The number of neutrons", "Protons plus neutrons", "The number of shells", "Atomic number = number of protons."],
    ["What does the mass number tell you?", "The number of protons plus neutrons", "The number of protons only", "The number of electrons", "The number of neutrons only", "Mass number = protons + neutrons."],
    ["What are isotopes?", "Atoms of the same element with different numbers of neutrons", "Atoms with different numbers of protons", "Atoms that have lost electrons", "Different elements with the same mass", "Isotopes have the same protons but different neutrons."],
    ["What is the electron arrangement of sodium (atomic number 11)?", "2, 8, 1", "2, 9", "8, 2, 1", "2, 8, 2", "Shells fill 2, then 8, then the last 1."],
    ["What is the electron arrangement of chlorine (atomic number 17)?", "2, 8, 7", "2, 8, 8", "8, 8, 1", "2, 7, 8", "17 = 2 + 8 + 7."],
    ["Elements in the same group have the same number of what?", "Outer-shell electrons", "Neutrons", "Electron shells", "Protons", "That is why they react in similar ways."],
    ["Elements in the same period have the same number of what?", "Occupied electron shells", "Outer-shell electrons", "Protons", "Neutrons", "Each period adds a new shell."],
    ["What are the Group 1 elements called?", "Alkali metals", "Halogens", "Noble gases", "Transition metals", "Lithium, sodium and potassium are alkali metals."],
    ["What are the Group 17 (Group 7) elements called?", "Halogens", "Alkali metals", "Noble gases", "Transition metals", "Fluorine, chlorine, bromine and iodine are halogens."],
    ["Why are noble gases very unreactive?", "They have full outer electron shells", "They have no electrons", "They are very heavy", "They are metals", "A full outer shell is stable."],
    ["How does reactivity change going down Group 1?", "It increases", "It decreases", "It stays the same", "It goes up then down", "The outer electron is further from the nucleus and lost more easily."],
    ["How does reactivity change going down the halogens?", "It decreases", "It increases", "It stays the same", "It goes down then up", "It gets harder to gain an electron further from the nucleus."],
    ["Why did Mendeleev leave gaps in his periodic table?", "For elements not yet discovered", "To make it look neat", "For elements that are radioactive", "Because he ran out of space", "He predicted undiscovered elements, which were later found."],
    ["Which of these is a noble gas?", "Argon", "Nitrogen", "Chlorine", "Oxygen", "Argon is in Group 18 (Group 0)."],
    ["A sodium atom loses one electron. What is the charge on the sodium ion?", "1+", "1−", "2+", "0", "Losing a negative electron leaves a 1+ charge."],
    ["Which particle has by far the smallest mass?", "Electron", "Proton", "Neutron", "Nucleus", "An electron is about 1/1840 the mass of a proton."],
    ["An atom has 6 protons. Which element is it?", "Carbon", "Oxygen", "Nitrogen", "Boron", "Carbon's atomic number is 6."],
    ["An atom has 8 protons. Which element is it?", "Oxygen", "Carbon", "Neon", "Nitrogen", "Oxygen's atomic number is 8."],
    ["What is the maximum number of electrons in the first shell?", "2", "8", "18", "1", "The first shell holds up to 2 electrons."],
    ["Where are metals found on the periodic table?", "On the left and in the middle", "Only on the far right", "Only in the top row", "Only in Group 18", "Non-metals are on the right."],
    ["What did Rutherford's gold foil experiment show?", "Atoms have a small, dense, positive nucleus", "Atoms are solid balls", "Electrons are inside the nucleus", "Atoms have no charge", "Most alpha particles passed through but a few bounced back."],
    ["Who suggested the plum pudding model of the atom?", "J. J. Thomson", "Ernest Rutherford", "Niels Bohr", "John Dalton", "Thomson discovered the electron and proposed the plum pudding model."],
    ["How do carbon-12 and carbon-14 atoms differ?", "In the number of neutrons", "In the number of protons", "In the number of electrons", "In their charge", "They are isotopes: 6 and 8 neutrons."],
    ["What is the maximum number of electrons in the second shell?", "8", "2", "18", "6", "In this model the second shell holds up to 8."],
  ];

  const REACT9 = [
    ["Ionic bonding usually happens between which elements?", "A metal and a non-metal", "Two non-metals", "Two metals", "Two noble gases", "Metals lose electrons and non-metals gain them."],
    ["What is a covalent bond?", "A shared pair of electrons", "Electrons transferred from one atom to another", "Attraction between positive ions and a sea of electrons", "A bond between two nuclei", "Non-metal atoms share electron pairs."],
    ["What is metallic bonding?", "Positive metal ions held in a sea of delocalised electrons", "A shared pair of electrons", "Transfer of electrons to a non-metal", "Weak forces between molecules", "The free electrons let metals conduct."],
    ["Why does sodium chloride have a high melting point?", "Strong attraction between oppositely charged ions", "Weak forces between molecules", "It contains shared electrons", "It is a metal", "Lots of energy is needed to break the ionic lattice."],
    ["When can ionic compounds conduct electricity?", "When melted or dissolved in water", "Only when solid", "Never", "Only when cold", "The ions must be free to move."],
    ["What is the formula of magnesium oxide?", "MgO", "MgO₂", "Mg₂O", "Mg₂O₃", "Mg²⁺ and O²⁻ combine one to one."],
    ["What is the formula of calcium chloride?", "CaCl₂", "CaCl", "Ca₂Cl", "CaCl₃", "Ca²⁺ needs two Cl⁻ ions."],
    ["What is the formula of aluminium oxide?", "Al₂O₃", "AlO", "Al₃O₂", "AlO₂", "2 Al³⁺ (6+) balance 3 O²⁻ (6−)."],
    ["Which is the balanced equation for hydrogen burning?", "2H₂ + O₂ → 2H₂O", "H₂ + O₂ → H₂O", "H₂ + O₂ → 2H₂O", "2H₂ + 2O₂ → 2H₂O", "4 H and 2 O on each side."],
    ["Which is the balanced equation for magnesium burning?", "2Mg + O₂ → 2MgO", "Mg + O₂ → MgO", "Mg + O₂ → 2MgO", "2Mg + 2O₂ → 2MgO", "2 Mg and 2 O on each side."],
    ["Balance: N₂ + _H₂ → 2NH₃. What number goes in the gap?", "3", "2", "6", "1", "2NH₃ has 6 H atoms, so 3H₂."],
    ["Balance: CH₄ + _O₂ → CO₂ + 2H₂O. What number goes in the gap?", "2", "1", "3", "4", "The right side has 2 + 2 = 4 O atoms, so 2O₂."],
    ["Which is the balanced equation for sodium reacting with chlorine?", "2Na + Cl₂ → 2NaCl", "Na + Cl₂ → NaCl", "Na + Cl → NaCl₂", "2Na + Cl₂ → NaCl", "2 Na and 2 Cl on each side."],
    ["10 g of reactants react completely in a sealed flask. What is the mass of the products?", "10 g", "More than 10 g", "Less than 10 g", "0 g", "Mass is conserved: no atoms are made or destroyed."],
    ["What is an exothermic reaction?", "One that releases heat to the surroundings", "One that takes in heat from the surroundings", "One that needs light", "One that produces no products", "Exothermic reactions warm the surroundings."],
    ["Which of these reactions is endothermic?", "Photosynthesis", "Burning methane", "Respiration", "Neutralisation", "Photosynthesis takes in energy from light."],
    ["Which change will speed up a reaction?", "Raising the temperature", "Using bigger lumps", "Diluting the acid", "Cooling the mixture", "Particles move faster and collide more often and with more energy."],
    ["What does a catalyst do?", "Speeds up a reaction without being used up", "Slows a reaction down", "Is used up in the reaction", "Changes the products", "Catalysts provide a pathway with lower activation energy."],
    ["Why does magnesium powder react faster with acid than a magnesium ribbon?", "Powder has a larger surface area", "Powder is a different element", "Powder is hotter", "Powder has more mass", "More surface means more collisions per second."],
    ["What are the products of complete combustion of a hydrocarbon?", "Carbon dioxide and water", "Carbon monoxide and hydrogen", "Oxygen and water", "Carbon and hydrogen", "Hydrocarbon + oxygen → carbon dioxide + water."],
    ["What do you get when an acid reacts with a metal carbonate?", "A salt, water and carbon dioxide", "A salt and hydrogen", "A salt and oxygen", "Only water", "Carbonates fizz as CO₂ is given off."],
    ["What is the test for carbon dioxide?", "It turns limewater milky", "It relights a glowing splint", "It gives a squeaky pop", "It bleaches damp litmus", "CO₂ turns limewater cloudy."],
    ["What is oxidation?", "Gain of oxygen", "Loss of oxygen", "Gain of hydrogen", "Gain of neutrons", "In simple terms, oxidation is gaining oxygen."],
    ["Which salt forms when hydrochloric acid reacts with sodium hydroxide?", "Sodium chloride", "Sodium sulfate", "Sodium nitrate", "Hydrogen chloride", "Hydrochloric acid makes chlorides."],
    ["What forms when magnesium reacts with sulfuric acid?", "Magnesium sulfate and hydrogen", "Magnesium chloride and hydrogen", "Magnesium sulfate and water", "Magnesium oxide and hydrogen", "Metal + acid → salt + hydrogen."],
    ["How many atoms are in one molecule of H₂SO₄?", "7", "3", "6", "8", "2 H + 1 S + 4 O = 7."],
    ["How many oxygen atoms are shown in 2CO₂?", "4", "2", "3", "6", "2 molecules × 2 O atoms = 4."],
    ["Iron is placed in copper sulfate solution and copper forms. Why?", "Iron is more reactive than copper", "Copper is more reactive than iron", "Iron and copper are equally reactive", "Copper sulfate is a catalyst", "A more reactive metal displaces a less reactive one."],
    ["How many covalent bonds are in a water molecule (H₂O)?", "2", "1", "3", "4", "Oxygen forms one bond with each hydrogen."],
  ];

  const MOTION9 = [
    ["What does Newton's first law say?", "An object stays still or moves at constant velocity unless a resultant force acts", "Force equals mass times acceleration", "Every action has an equal and opposite reaction", "Heavier objects fall faster", "No resultant force means no change in motion."],
    ["Which equation is Newton's second law?", "F = m × a", "v = f × λ", "V = I × R", "P = E ÷ t", "Resultant force = mass × acceleration."],
    ["Newton's third law says forces come in pairs. What is true about the pair?", "Equal in size, opposite in direction, on different objects", "Equal in size, same direction, on the same object", "Different sizes, on the same object", "They always cancel out", "The forces act on two different objects, so they do not cancel."],
    ["How is velocity different from speed?", "Velocity includes direction", "Velocity is always faster", "Velocity has no units", "Velocity is only for cars", "Velocity is a vector: speed in a given direction."],
    ["What is the unit of acceleration?", "m/s²", "m/s", "N", "kg", "Acceleration is change in velocity per second."],
    ["What does the gradient of a velocity–time graph show?", "Acceleration", "Distance", "Speed", "Force", "Gradient = change in velocity ÷ time."],
    ["What does the area under a velocity–time graph show?", "Distance travelled", "Acceleration", "Force", "Time", "Area = velocity × time = distance."],
    ["What does the gradient of a distance–time graph show?", "Speed", "Acceleration", "Distance", "Mass", "Gradient = distance ÷ time."],
    ["When does a falling skydiver reach terminal velocity?", "When air resistance equals weight", "When weight is zero", "When air resistance is zero", "As soon as they jump", "The resultant force is zero, so speed stays constant."],
    ["How is momentum calculated?", "Mass × velocity", "Mass × acceleration", "Force × distance", "Mass ÷ volume", "p = m × v, in kg m/s."],
    ["What is stopping distance?", "Thinking distance plus braking distance", "Braking distance only", "Thinking distance minus braking distance", "Speed × mass", "Stopping distance = thinking + braking distance."],
    ["Which increases a driver's thinking distance?", "Being tired", "Icy roads", "Worn tyres", "Worn brakes", "Tiredness slows reaction time."],
    ["Which increases a car's braking distance?", "A wet road", "The driver being tired", "The driver using a phone", "The driver drinking alcohol", "Less friction between tyres and road means longer braking."],
    ["Which of these is a scalar quantity?", "Speed", "Velocity", "Force", "Acceleration", "Scalars have size only, no direction."],
    ["Which of these is a vector quantity?", "Force", "Mass", "Temperature", "Time", "Force has size and direction."],
    ["Why do passengers lurch forward when a bus brakes suddenly?", "Their bodies tend to keep moving (inertia)", "The bus pushes them forward", "Gravity suddenly increases", "Air pushes them forward", "No force has acted on them yet to slow them."],
    ["How does a rocket move upwards?", "It pushes gas down and the gas pushes the rocket up", "It pushes against the air above it", "Gravity pushes it up", "It is pulled up by the Sun", "This is Newton's third law."],
    ["A book rests on a table. Which force balances its weight?", "The normal contact force from the table", "Friction", "Air resistance", "Tension", "The table pushes up with an equal force."],
    ["Roughly what is the acceleration of a freely falling object near Earth?", "9.8 m/s²", "1 m/s²", "98 m/s²", "0 m/s²", "Gravitational acceleration is about 9.8 m/s²."],
    ["On a velocity–time graph, what does a horizontal line show?", "Constant velocity", "The object is stopped", "Constant acceleration", "Deceleration", "Velocity is not changing."],
    ["On a velocity–time graph, what does a line sloping downwards show?", "Deceleration", "Constant velocity", "Acceleration getting bigger", "The object is stopped", "Velocity is decreasing."],
    ["A moving object has zero resultant force on it. What happens?", "It moves at constant velocity", "It stops immediately", "It speeds up", "It slows down", "Newton's first law: no change in motion."],
    ["The resultant force on an object doubles but its mass stays the same. What happens to its acceleration?", "It doubles", "It halves", "It stays the same", "It quadruples", "a = F ÷ m, so a is proportional to F."],
    ["The same force acts on an object with twice the mass. What happens to the acceleration?", "It halves", "It doubles", "It stays the same", "It quadruples", "a = F ÷ m."],
    ["How do seat belts reduce injuries in a crash?", "They make the body stop over a longer time, reducing the force", "They make the car stop faster", "They increase the force on the body", "They reduce the car's mass", "A longer stopping time means a smaller force."],
    ["What happens when a skydiver opens their parachute?", "Air resistance increases and they slow down", "Weight increases", "They speed up", "Air resistance disappears", "Upward force becomes bigger than weight, so they decelerate."],
    ["What is the unit of momentum?", "kg m/s", "N", "m/s²", "J", "Momentum = mass (kg) × velocity (m/s)."],
  ];

  const ELEC9 = [
    ["What is the unit of electric current?", "Ampere (A)", "Volt (V)", "Ohm (Ω)", "Watt (W)", "Current is measured in amps."],
    ["What is the unit of potential difference?", "Volt (V)", "Ampere (A)", "Ohm (Ω)", "Coulomb (C)", "Potential difference is measured in volts."],
    ["What is the unit of resistance?", "Ohm (Ω)", "Volt (V)", "Ampere (A)", "Joule (J)", "Resistance is measured in ohms."],
    ["How is an ammeter connected in a circuit?", "In series", "In parallel", "Across the battery only", "It is not connected", "The current must flow through the ammeter."],
    ["How is a voltmeter connected?", "In parallel across the component", "In series with the component", "Instead of the battery", "Only to the switch", "It compares the potential on each side of the component."],
    ["In a series circuit, how does the current compare at different points?", "It is the same everywhere", "It is biggest near the battery", "It gets used up", "It is zero after each bulb", "There is only one path, so the current is the same."],
    ["In a parallel circuit, how does the potential difference across each branch compare with the supply?", "It is the same as the supply", "It is half the supply", "It is zero", "It is double the supply", "Each branch gets the full supply voltage."],
    ["How do you find the total resistance of resistors in series?", "Add the resistances together", "Multiply them", "Take the smallest one", "Subtract them", "R total = R₁ + R₂ + …"],
    ["More identical bulbs are added in series to a battery. What happens to the bulbs?", "They get dimmer", "They get brighter", "They stay the same", "They all go out", "More resistance means less current."],
    ["In a metal wire, what is an electric current a flow of?", "Electrons", "Protons", "Neutrons", "Atoms", "Free electrons carry the current in metals."],
    ["Which of these is a good electrical insulator?", "Rubber", "Copper", "Aluminium", "Graphite", "Rubber does not let current flow easily."],
    ["What does a fuse do?", "Melts and breaks the circuit if the current is too high", "Increases the current", "Stores charge", "Changes AC to DC", "Fuses protect against too much current."],
    ["A balloon rubbed on hair becomes negatively charged. Why?", "It gains electrons", "It gains protons", "It loses electrons", "It loses neutrons", "Electrons move from the hair to the balloon."],
    ["What happens when two negatively charged objects are brought together?", "They repel", "They attract", "Nothing happens", "They both become positive", "Like charges repel."],
    ["What happens to the resistance of a wire if it is made longer?", "It increases", "It decreases", "It stays the same", "It becomes zero", "Electrons collide with more ions in a longer wire."],
    ["As temperature rises, what happens to the resistance of a thermistor?", "It decreases", "It increases", "It stays the same", "It becomes infinite", "Typical (NTC) thermistors have lower resistance when hot."],
    ["As light gets brighter, what happens to the resistance of an LDR?", "It decreases", "It increases", "It stays the same", "It becomes infinite", "Light-dependent resistors conduct better in bright light."],
    ["What does a diode do?", "Lets current flow in one direction only", "Stores energy", "Measures current", "Increases voltage", "A diode has very high resistance in reverse."],
    ["For an ohmic resistor at constant temperature, how are current and potential difference related?", "Current is directly proportional to potential difference", "Current decreases as potential difference increases", "Current does not depend on potential difference", "Current is always zero", "This is Ohm's law."],
    ["What is the unit of electric charge?", "Coulomb (C)", "Ampere (A)", "Volt (V)", "Watt (W)", "Charge = current × time, in coulombs."],
    ["What is the unit of power?", "Watt (W)", "Joule (J)", "Volt (V)", "Newton (N)", "1 watt is 1 joule per second."],
    ["The kilowatt-hour (kWh) is a unit of what?", "Energy", "Power", "Current", "Charge", "kWh = power (kW) × time (h), an amount of energy."],
    ["What kind of current does a battery supply?", "Direct current (DC)", "Alternating current (AC)", "Both AC and DC at once", "No current", "A battery gives a current in one direction."],
    ["A switch in a series circuit is opened. What happens to the current?", "It stops", "It doubles", "It stays the same", "It reverses", "An open switch breaks the circuit."],
    ["Why does a filament lamp's resistance increase as it gets brighter?", "The filament gets hotter", "The filament gets shorter", "The battery gets stronger", "The glass gets thicker", "Hot metal ions vibrate more and get in the way of electrons."],
    ["Which change makes an electromagnet stronger?", "Adding more turns of wire", "Removing the iron core", "Lowering the current", "Using a plastic core", "More turns, more current or an iron core make it stronger."],
    ["Bulbs are connected in parallel. One bulb breaks. What happens to the others?", "They stay on", "They all go out", "They get dimmer", "They flash", "Each branch is a separate complete path."],
  ];

  const WAVES9 = [
    ["In a transverse wave, how do the vibrations compare with the direction of travel?", "They are at right angles to it", "They are parallel to it", "They are opposite to it", "There are no vibrations", "Light and water waves are transverse."],
    ["Which of these is a longitudinal wave?", "Sound", "Light", "Radio", "Ripples on water", "Sound vibrations are parallel to the direction of travel."],
    ["Why can't sound travel through space?", "Space is a vacuum with no particles to vibrate", "Space is too cold", "Space is too dark", "Sound is too slow", "Sound needs a medium."],
    ["What is the speed of light in a vacuum?", "About 300 000 000 m/s", "About 340 m/s", "About 3000 m/s", "About 300 m/s", "Light travels at about 3 × 10⁸ m/s."],
    ["Roughly what is the speed of sound in air?", "340 m/s", "3 m/s", "3400 m/s", "300 000 000 m/s", "Sound travels about 340 m/s in air."],
    ["What is the unit of frequency?", "Hertz (Hz)", "Metre (m)", "Decibel (dB)", "Second (s)", "1 Hz is one wave per second."],
    ["Increasing the amplitude of a sound wave makes the sound...", "Louder", "Higher pitched", "Lower pitched", "Faster", "Amplitude relates to loudness."],
    ["A sound has a higher frequency. How does it sound?", "Higher pitched", "Louder", "Quieter", "Lower pitched", "Frequency determines pitch."],
    ["What is the wavelength of a wave?", "The distance between two neighbouring crests", "The height of a crest", "The number of waves per second", "The speed of the wave", "Wavelength is one complete wave length."],
    ["What is the normal range of human hearing?", "20 Hz to 20 000 Hz", "2 Hz to 200 Hz", "200 Hz to 2000 Hz", "20 000 Hz to 200 000 Hz", "Young people hear roughly 20 Hz to 20 kHz."],
    ["What is ultrasound?", "Sound above 20 000 Hz", "Sound below 20 Hz", "Very loud sound", "Light that we cannot see", "Ultrasound is too high for humans to hear."],
    ["Which electromagnetic wave has the highest frequency?", "Gamma rays", "Radio waves", "Infrared", "Visible light", "Gamma rays are at the high-frequency end."],
    ["Which electromagnetic wave has the longest wavelength?", "Radio waves", "Gamma rays", "X-rays", "Ultraviolet", "Radio waves are at the long-wavelength end."],
    ["Which electromagnetic radiation causes sunburn?", "Ultraviolet", "Radio waves", "Microwaves", "Infrared", "UV damages skin cells."],
    ["Which electromagnetic wave is used to take images of bones?", "X-rays", "Radio waves", "Microwaves", "Visible light", "X-rays pass through soft tissue but are absorbed by bone."],
    ["Which electromagnetic wave do TV remote controls use?", "Infrared", "X-rays", "Gamma rays", "Ultraviolet", "Remotes send pulses of infrared."],
    ["What is the law of reflection?", "Angle of incidence equals angle of reflection", "Angle of reflection is always 90°", "Light always bends towards the normal", "Angle of incidence is double the angle of reflection", "Angles are measured from the normal."],
    ["What is refraction?", "A wave changing direction as it changes speed entering a new material", "A wave bouncing off a surface", "A wave losing energy", "A wave spreading through a gap", "Light bends when its speed changes."],
    ["Light passes from air into glass at an angle. Which way does it bend?", "Towards the normal", "Away from the normal", "It does not bend", "Back the way it came", "Light slows down in glass, so it bends towards the normal."],
    ["What is it called when a prism splits white light into colours?", "Dispersion", "Reflection", "Diffraction", "Absorption", "Different colours refract by different amounts."],
    ["Which colour of visible light is refracted most by a prism?", "Violet", "Red", "Green", "Yellow", "Violet has the shortest wavelength and bends most."],
    ["Why does a red apple look red in white light?", "It reflects red light and absorbs other colours", "It absorbs red light", "It makes red light", "It reflects all colours", "We see the colour that is reflected."],
    ["What is an echo?", "A reflected sound", "A refracted sound", "A very loud sound", "A sound in a vacuum", "Echoes are sound bouncing off a surface."],
    ["What are optical fibres based on?", "Total internal reflection", "Dispersion", "Absorption", "Diffraction of sound", "Light reflects along the inside of the fibre."],
    ["How do the speeds of different electromagnetic waves in a vacuum compare?", "They are all the same", "Gamma rays are fastest", "Radio waves are fastest", "Visible light is slowest", "All EM waves travel at about 3 × 10⁸ m/s in a vacuum."],
    ["What does a convex lens do to parallel rays of light?", "Brings them to a focus", "Spreads them out", "Reflects them back", "Stops them", "A convex (converging) lens focuses light."],
    ["How is wave speed calculated?", "Frequency × wavelength", "Frequency ÷ wavelength", "Amplitude × frequency", "Amplitude ÷ wavelength", "v = f × λ."],
  ];

  const POWER9 = [
    ["What is power?", "The rate at which energy is transferred", "The total energy used", "A type of force", "The mass of an object", "Power = energy ÷ time."],
    ["What is 1 watt equal to?", "1 joule per second", "1 newton per metre", "1 joule per kilogram", "1 volt per amp", "1 W = 1 J/s."],
    ["How many watts are in 1 kilowatt?", "1000", "100", "10", "1 000 000", "Kilo means 1000."],
    ["Which is the equation for kinetic energy?", "½ × m × v²", "m × g × h", "m × v", "F × d", "KE = ½mv²."],
    ["Which is the equation for gravitational potential energy?", "m × g × h", "½ × m × v²", "m × a", "V × I", "GPE = mgh."],
    ["A car's speed doubles. What happens to its kinetic energy?", "It becomes 4 times bigger", "It doubles", "It stays the same", "It halves", "KE depends on v², and 2² = 4."],
    ["An object's mass doubles at the same speed. What happens to its kinetic energy?", "It doubles", "It becomes 4 times bigger", "It halves", "It stays the same", "KE is proportional to mass."],
    ["How is efficiency calculated?", "Useful energy out ÷ total energy in", "Total energy in ÷ useful energy out", "Wasted energy ÷ useful energy", "Useful energy out − total energy in", "Multiply by 100 for a percentage."],
    ["How is work done calculated?", "Force × distance moved", "Force ÷ distance", "Mass × acceleration", "Power × voltage", "W = F × d."],
    ["What is the unit of work done?", "Joule (J)", "Watt (W)", "Newton (N)", "Metre (m)", "Work done is energy transferred, so joules."],
    ["What is specific heat capacity?", "The energy needed to raise 1 kg of a substance by 1 °C", "The temperature at which a substance boils", "The energy needed to melt a substance", "How hot a substance can get", "It is measured in J/kg °C."],
    ["Water has a high specific heat capacity. What does this mean?", "It takes a lot of energy to heat it up", "It heats up very quickly", "It cannot be heated", "It boils at a low temperature", "Lots of energy is needed per kg per °C."],
    ["A ball falls with no air resistance. Which energy transfer happens?", "Gravitational potential to kinetic", "Kinetic to gravitational potential", "Chemical to kinetic", "Kinetic to elastic", "It loses height and gains speed."],
    ["At the highest point of its swing, a pendulum has...", "Maximum gravitational potential energy", "Maximum kinetic energy", "No energy at all", "Maximum speed", "It is momentarily still at the top."],
    ["On a Sankey diagram, what does the width of an arrow show?", "The amount of energy", "The time taken", "The speed of the energy", "The type of device", "Wider arrows mean more energy."],
    ["What unit do electricity bills use for energy?", "Kilowatt-hour (kWh)", "Watt (W)", "Volt (V)", "Newton (N)", "1 kWh is 1 kW used for 1 hour."],
    ["A 2 kW heater is on for 3 hours. How much energy does it use?", "6 kWh", "5 kWh", "1.5 kWh", "0.67 kWh", "2 kW × 3 h = 6 kWh."],
    ["Why are LED bulbs better than filament bulbs?", "They waste less energy as heat", "They give out more heat", "They use more power", "They have a shorter life", "LEDs are much more efficient."],
    ["Which is a disadvantage of wind power?", "It does not work when there is no wind", "It releases carbon dioxide while running", "It uses up fuel", "It produces nuclear waste", "Wind is unreliable."],
    ["Which is a disadvantage of nuclear power?", "It produces radioactive waste", "It releases lots of carbon dioxide while running", "It only works when sunny", "It cannot generate much electricity", "Radioactive waste must be stored safely for a very long time."],
    ["Why does oiling a machine improve its efficiency?", "It reduces friction, so less energy is wasted as heat", "It adds chemical energy", "It makes the machine heavier", "It increases friction", "Lubrication reduces wasted energy."],
    ["A 100 W bulb is on for 10 s. How much energy does it transfer?", "1000 J", "10 J", "110 J", "100 J", "E = P × t = 100 × 10 = 1000 J."],
    ["Which object stores elastic potential energy?", "A stretched spring", "A moving car", "A hot drink", "A battery", "Stretched or squashed objects store elastic energy."],
    ["Two students of equal weight run up the same stairs. A takes 10 s and B takes 20 s. Who is more powerful?", "A, because A transfers the same energy in less time", "B, because B takes longer", "They have equal power", "B, because B does more work", "Same energy, less time means more power."],
    ["What happens to energy that is wasted?", "It spreads out into the surroundings, usually as heat", "It is destroyed", "It turns into mass", "It goes back into the fuel", "Energy is conserved but dissipated."],
    ["What is the unit of power?", "Watt (W)", "Joule (J)", "Newton (N)", "Kilogram (kg)", "Power is measured in watts."],
    ["Which of these is a renewable energy resource?", "Geothermal", "Coal", "Uranium", "Natural gas", "Heat from inside the Earth will not run out on human timescales."],
  ];

  const ENV9 = [
    ["Which greenhouse gas is mainly released by burning fossil fuels?", "Carbon dioxide", "Oxygen", "Nitrogen", "Argon", "Burning coal, oil and gas releases CO₂."],
    ["Which of these is a major source of methane?", "Cattle farming", "Wind turbines", "Solar panels", "Planting trees", "Cows release methane as they digest food."],
    ["How do greenhouse gases warm the Earth?", "They absorb infrared radiation given off by the Earth and re-emit it", "They block all sunlight", "They make the Sun hotter", "They reflect visible light into space", "Trapped infrared warms the lower atmosphere."],
    ["What does the ozone layer absorb?", "Ultraviolet radiation", "Infrared radiation", "Radio waves", "Sound", "Ozone protects us from harmful UV."],
    ["Which gases mainly cause acid rain?", "Sulfur dioxide and nitrogen oxides", "Oxygen and nitrogen", "Helium and argon", "Water vapour and oxygen", "These dissolve in rainwater to form acids."],
    ["Why does deforestation increase carbon dioxide in the air?", "Fewer trees take in CO₂, and burning or rotting wood releases it", "Trees give out CO₂ when alive", "Soil absorbs oxygen", "Animals breathe less", "Trees are a carbon store and remove CO₂ by photosynthesis."],
    ["What is eutrophication?", "Fertiliser in water causes algae to grow, then oxygen runs out", "Water becomes too salty", "Rivers dry up", "Fish eat too many plants", "Decomposers use up oxygen as dead algae rot, so fish die."],
    ["What is a carbon footprint?", "The total greenhouse gases released by a person, product or activity", "A footprint left in coal", "The carbon in your body", "The size of a forest", "It is usually measured in tonnes of CO₂ equivalent."],
    ["What does biodegradable mean?", "It can be broken down by microorganisms", "It can be recycled", "It is made from oil", "It dissolves in water", "Microorganisms decompose biodegradable materials."],
    ["Which of these is an effect of global warming?", "Rising sea levels", "A thicker ozone layer", "Less carbon dioxide", "Colder summers everywhere", "Melting land ice and warming water raise sea levels."],
    ["Which of these makes sea levels rise?", "Ice sheets on land melting", "More cloud cover", "Acid rain", "A thinner ozone layer", "Meltwater from land ice adds water to the oceans."],
    ["Which of these is a carbon sink?", "Oceans", "Power stations", "Cars", "Volcanoes", "Oceans and forests absorb carbon dioxide."],
    ["Which process removes carbon dioxide from the air?", "Photosynthesis", "Respiration", "Combustion", "Decomposition", "Plants take in CO₂ to make glucose."],
    ["Which process adds carbon dioxide to the air?", "Combustion", "Photosynthesis", "Dissolving in oceans", "Forming fossil fuels", "Burning fuels releases CO₂."],
    ["Lots of lichens grow on trees in an area. What does this suggest?", "The air is clean, with little sulfur dioxide", "The air is very polluted", "The soil is acidic", "There is too much rain", "Many lichens cannot survive sulfur dioxide pollution."],
    ["Many mayfly nymphs live in a stream. What does this suggest?", "The water is clean and well oxygenated", "The water is very polluted", "The water is too warm", "The water is salty", "Mayfly nymphs need clean, oxygen-rich water."],
    ["A pesticide builds up along a food chain. Which organism will have the highest concentration?", "The top predator", "The producer", "The herbivore", "The plants it was sprayed on", "Toxins accumulate at each level (bioaccumulation)."],
    ["What does sustainable development mean?", "Meeting today's needs without harming future generations", "Using resources as fast as possible", "Never using any resources", "Building more factories", "It balances people's needs with protecting the environment."],
    ["Roughly what is the concentration of carbon dioxide in the air today?", "About 420 parts per million", "About 42 parts per million", "About 4200 parts per million", "About 42%", "CO₂ is about 0.04% of the air, and rising."],
    ["The Paris Agreement aims to limit global warming to well below which figure?", "2 °C", "5 °C", "10 °C", "0.1 °C", "It aims for well below 2 °C, ideally 1.5 °C."],
    ["How were fossil fuels formed?", "From the remains of ancient organisms over millions of years", "From volcanic lava", "From sea salt", "From rocks melting", "Buried plants and sea creatures were changed by heat and pressure."],
    ["Why is recycling aluminium good for the environment?", "It uses much less energy than extracting new aluminium", "It makes aluminium heavier", "It creates more waste", "It needs more mining", "Recycling saves energy and resources."],
    ["Why is carbon monoxide dangerous?", "It reduces the oxygen the blood can carry", "It causes sunburn", "It makes rain acidic", "It damages the ozone layer", "CO binds to haemoglobin instead of oxygen."],
    ["What causes ocean acidification?", "Carbon dioxide dissolving in seawater", "Oxygen dissolving in seawater", "Salt from rivers", "Plastic in the sea", "Dissolved CO₂ forms a weak acid."],
    ["What is the biggest cause of biodiversity loss worldwide?", "Habitat destruction", "Too many zoos", "Planting trees", "Recycling", "Land clearing destroys the places species live."],
    ["Which process moves water from plants into the air?", "Transpiration", "Condensation", "Precipitation", "Infiltration", "Water evaporates from leaves through stomata."],
    ["Which energy resource releases no carbon dioxide while generating electricity?", "Solar power", "Coal", "Natural gas", "Oil", "Solar panels make electricity without burning fuel."],
  ];

  const SUBJ = { id: 'science', name: 'Science', topics: {
    7: [
      { id: 'sc7.cells', name: 'Cells and living things', gen: bank(CELLS7) },
      { id: 'sc7.matter', name: 'Particles and matter', gen: mix(bank(MATTER7), densityCalc) },
      { id: 'sc7.chem', name: 'Elements, acids, alkalis', gen: bank(CHEM7) },
      { id: 'sc7.forces', name: 'Forces and motion', gen: mix(bank(FORCES7), speedCalc, weightCalc) },
      { id: 'sc7.energy', name: 'Energy', gen: mix(bank(ENERGY7), efficiency7) },
      { id: 'sc7.eco', name: 'Ecosystems', gen: bank(ECO7) },
      { id: 'sc7.space', name: 'Earth and space', gen: bank(SPACE7) },
      { id: 'sc7.method', name: 'Working scientifically', gen: mix(bank(METHOD7), unitCalc, meanCalc) },
    ],
    9: [
      { id: 'sc9.gen', name: 'Cells, DNA and genetics', gen: bank(GEN9) },
      { id: 'sc9.body', name: 'Human body systems', gen: bank(BODY9) },
      { id: 'sc9.atoms', name: 'Atoms and periodic table', gen: mix(bank(ATOMS9), atomCalc) },
      { id: 'sc9.react', name: 'Bonding and reactions', gen: mix(bank(REACT9), mrCalc) },
      { id: 'sc9.motion', name: "Motion and Newton's laws", gen: mix(bank(MOTION9), fmaCalc, accelCalc) },
      { id: 'sc9.elec', name: 'Electricity', gen: mix(bank(ELEC9), ohmCalc, elecPowerCalc) },
      { id: 'sc9.waves', name: 'Waves, light and sound', gen: mix(bank(WAVES9), waveCalc, echoCalc) },
      { id: 'sc9.power', name: 'Energy and power', gen: mix(bank(POWER9), keCalc, gpeCalc, powerCalc, workCalc, efficiency9) },
      { id: 'sc9.env', name: 'Environment and climate', gen: bank(ENV9) },
    ],
  } };
  SUBJ._banks = { CELLS7, MATTER7, CHEM7, FORCES7, ENERGY7, ECO7, SPACE7, METHOD7, GEN9, BODY9, ATOMS9, REACT9, MOTION9, ELEC9, WAVES9, POWER9, ENV9 };
  SUBJ._mr = MR;
  if (typeof module !== 'undefined' && module.exports) module.exports = SUBJ;
  else (root.SUBJECTS = root.SUBJECTS || []).push(SUBJ);
})(this);
