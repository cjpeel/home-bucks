// Spanish question bank for Home Bucks.
// IB MYP Language acquisition. Grade 7 = MYP Year 2 (beginner), Grade 9 = MYP Year 4 (intermediate).
// Latin American Spanish; vosotros is never used.
(function (root) {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Each item: [question, right answer, wrong 1, wrong 2, wrong 3, explanation]
  const bank = items => { let deck = []; return () => { if (!deck.length) deck = shuffle(items.slice()); const [q, a, w1, w2, w3, sol] = deck.pop(); const options = shuffle([a, w1, w2, w3]); return { type: 'mc', q, options, correct: options.indexOf(a), sol, calc: false }; }; };
  const mc = (q, a, wrong, sol) => { const options = shuffle([a, ...wrong.slice(0, 3)]); return { type: 'mc', q, options, correct: options.indexOf(a), sol, calc: false }; };
  const mix = (...gens) => () => pick(gens)();

  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const uniq = a => [...new Set(a)];
  // 3 distinct wrong answers from a pool (never the right answer)
  const wrongs = (ans, pool) => shuffle(uniq(pool).filter(x => x && x !== ans)).slice(0, 3);

  // ---------- vocabulary, both directions ----------
  const vocab = pairs => () => {
    const i = Math.floor(Math.random() * pairs.length);
    const [es, en] = pairs[i];
    const others = shuffle(pairs.filter((_, j) => j !== i)).slice(0, 3);
    if (Math.random() < 0.5) return mc(`What does '${es}' mean?`, en, others.map(p => p[1]), `'${es}' means '${en}'.`);
    return mc(`How do you say '${en}' in Spanish?`, es, others.map(p => p[0]), `'${en}' is '${es}'.`);
  };

  // ---------- verb engine ----------
  // Persons: 0 yo, 1 tú, 2 él/ella/usted, 3 nosotros, 4 ellos/ellas/ustedes (no vosotros)
  const PERS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'ellos / ellas / ustedes'];
  const ENDS = {
    pres: { ar: ['o', 'as', 'a', 'amos', 'an'], er: ['o', 'es', 'e', 'emos', 'en'], ir: ['o', 'es', 'e', 'imos', 'en'] },
    pret: { ar: ['é', 'aste', 'ó', 'amos', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'ieron'] },
    imp: { ar: ['aba', 'abas', 'aba', 'ábamos', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'ían'] },
  };
  const FUT = ['é', 'ás', 'á', 'emos', 'án'], COND = ['ía', 'ías', 'ía', 'íamos', 'ían'];
  // ch: present stem change (ie, ue, i). yo: irregular present yo. fut: irregular future stem.
  // pres / pret / imp: full irregular tables.
  const V = {
    ser: { pres: ['soy', 'eres', 'es', 'somos', 'son'], pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'], imp: ['era', 'eras', 'era', 'éramos', 'eran'] },
    ir: { pres: ['voy', 'vas', 'va', 'vamos', 'van'], pret: ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'], imp: ['iba', 'ibas', 'iba', 'íbamos', 'iban'] },
    estar: { pres: ['estoy', 'estás', 'está', 'estamos', 'están'], pret: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvieron'] },
    tener: { pres: ['tengo', 'tienes', 'tiene', 'tenemos', 'tienen'], pret: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvieron'], fs: 'tendr' },
    venir: { pres: ['vengo', 'vienes', 'viene', 'venimos', 'vienen'], pret: ['vine', 'viniste', 'vino', 'vinimos', 'vinieron'], fs: 'vendr' },
    decir: { pres: ['digo', 'dices', 'dice', 'decimos', 'dicen'], pret: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijeron'], fs: 'dir' },
    hacer: { yo: 'hago', pret: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicieron'], fs: 'har' },
    poder: { ch: 'ue', pret: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudieron'], fs: 'podr' },
    poner: { yo: 'pongo', pret: ['puse', 'pusiste', 'puso', 'pusimos', 'pusieron'], fs: 'pondr' },
    salir: { yo: 'salgo', fs: 'saldr' },
    querer: { ch: 'ie', pret: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisieron'], fs: 'querr' },
    saber: { yo: 'sé', pret: ['supe', 'supiste', 'supo', 'supimos', 'supieron'], fs: 'sabr' },
    dar: { yo: 'doy', pret: ['di', 'diste', 'dio', 'dimos', 'dieron'] },
    ver: { yo: 'veo', pret: ['vi', 'viste', 'vio', 'vimos', 'vieron'], imp: ['veía', 'veías', 'veía', 'veíamos', 'veían'] },
    traer: { yo: 'traigo', pret: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajeron'] },
    conocer: { yo: 'conozco' },
    leer: { pret: ['leí', 'leíste', 'leyó', 'leímos', 'leyeron'] },
    pensar: { ch: 'ie' }, entender: { ch: 'ie' }, empezar: { ch: 'ie' }, preferir: { ch: 'ie' }, cerrar: { ch: 'ie' },
    perder: { ch: 'ie' }, despertar: { ch: 'ie' }, sentar: { ch: 'ie' }, divertir: { ch: 'ie' },
    dormir: { ch: 'ue' }, volver: { ch: 'ue' }, almorzar: { ch: 'ue' }, encontrar: { ch: 'ue' }, jugar: { ch: 'ue' }, acostar: { ch: 'ue' },
    pedir: { ch: 'i' }, servir: { ch: 'i' }, repetir: { ch: 'i' }, vestir: { ch: 'i' },
  };
  const swapLast = (s, from, to) => { const k = s.lastIndexOf(from); return k < 0 ? s : s.slice(0, k) + to + s.slice(k + from.length); };
  function conj(inf, tense) {
    const v = V[inf] || {};
    if (v[tense]) return v[tense].slice();
    const type = inf.slice(-2), stem = inf.slice(0, -2);
    if (tense === 'fut' || tense === 'cond') { const b = v.fs || inf; return (tense === 'fut' ? FUT : COND).map(e => b + e); }
    const ends = ENDS[tense][type];
    if (tense === 'pres') {
      let st = stem;
      if (v.ch === 'ie') st = swapLast(stem, 'e', 'ie');
      if (v.ch === 'ue') st = stem.indexOf('o') >= 0 ? swapLast(stem, 'o', 'ue') : swapLast(stem, 'u', 'ue');
      if (v.ch === 'i') st = swapLast(stem, 'e', 'i');
      const f = ends.map((e, p) => (p === 3 ? stem : st) + e);
      if (v.yo) f[0] = v.yo;
      return f;
    }
    if (tense === 'pret') {
      const f = ends.map(e => stem + e);
      if (type === 'ar') {
        if (inf.endsWith('car')) f[0] = stem.slice(0, -1) + 'qué';
        else if (inf.endsWith('gar')) f[0] = stem + 'ué';
        else if (inf.endsWith('zar')) f[0] = stem.slice(0, -1) + 'cé';
      }
      if (type === 'ir' && v.ch) { // -ir stem changers: e→i, o→u in 3rd person
        const s3 = v.ch === 'ue' ? swapLast(stem, 'o', 'u') : swapLast(stem, 'e', 'i');
        f[2] = s3 + 'ió'; f[4] = s3 + 'ieron';
      }
      return f;
    }
    return ends.map(e => stem + e); // imperfect
  }
  const RP = ['me', 'te', 'se', 'nos', 'se'];
  const conjAny = (inf, tense) => inf.endsWith('se') ? conj(inf.slice(0, -2), tense).map((x, p) => RP[p] + ' ' + x) : conj(inf, tense);

  const SUBJS = [['yo', 0], ['tú', 1], ['él', 2], ['ella', 2], ['usted', 2], ['mi hermano', 2], ['Ana', 2], ['nosotros', 3], ['Ana y yo', 3], ['ellos', 4], ['ellas', 4], ['ustedes', 4], ['mis padres', 4]];
  const TN = { pres: 'present', pret: 'preterite', imp: 'imperfect', fut: 'future', cond: 'conditional' };
  // "Choose the preterite: Ayer nosotros ___ (comer) en casa."
  const conjGen = (tense, verbs, leads) => () => {
    const [inf, tail] = pick(verbs), [s, p] = pick(SUBJS), lead = pick(leads);
    const f = conjAny(inf, tense), a = f[p];
    const sent = lead ? `${lead} ${s}` : cap(s);
    return mc(`Choose the ${TN[tense]}: ${sent} ___ (${inf}) ${tail}.`, a, wrongs(a, f), `${cap(inf)}, ${TN[tense]}, ${s}: ${a}.`);
  };
  // "In the preterite, who does 'comiste' refer to?"
  const whoGen = (tense, verbs) => () => {
    for (;;) {
      const inf = pick(verbs), f = conj(inf, tense), p = Math.floor(Math.random() * 5), a = f[p];
      if (f.filter(x => x === a).length > 1) continue;
      return mc(`In the ${TN[tense]}, who does '${a}' refer to?`, PERS[p], wrongs(PERS[p], PERS), `'${a}' is the ${PERS[p]} form of ${inf}.`);
    }
  };

  // ---------- verb lists with sentence endings ----------
  const PRES7 = [['hablar', 'español en clase'], ['estudiar', 'en la biblioteca'], ['trabajar', 'mucho'], ['escuchar', 'música'], ['bailar', 'en la fiesta'],
    ['cantar', 'en el coro'], ['nadar', 'en el mar'], ['cocinar', 'la cena'], ['comprar', 'fruta en el mercado'], ['tomar', 'el autobús'], ['caminar', 'al colegio'],
    ['mirar', 'la tele'], ['comer', 'en casa'], ['beber', 'agua'], ['leer', 'un libro'], ['aprender', 'español'], ['correr', 'en el parque'], ['vender', 'limonada'],
    ['comprender', 'la lección'], ['vivir', 'en Nassau'], ['escribir', 'un correo'], ['abrir', 'la ventana'], ['recibir', 'muchos regalos'], ['compartir', 'la pizza'],
    ['asistir', 'a clase'], ['practicar', 'el piano'], ['llegar', 'temprano'], ['visitar', 'a los abuelos']];
  const PRES9 = [['ser', 'de las Bahamas'], ['ir', 'al colegio'], ['tener', 'un examen'], ['hacer', 'la tarea'], ['poder', 'nadar muy bien'], ['decir', 'la verdad'],
    ['poner', 'la mesa'], ['salir', 'de casa temprano'], ['venir', 'a la fiesta'], ['querer', 'un helado'], ['estar', 'en casa'], ['ver', 'la tele'], ['traer', 'el almuerzo'],
    ['conocer', 'a Marta'], ['saber', 'la respuesta'], ['dar', 'un paseo'], ['pensar', 'mucho en el futuro'], ['entender', 'la lección'], ['empezar', 'a las ocho'],
    ['preferir', 'el fútbol'], ['cerrar', 'la puerta'], ['perder', 'el autobús'], ['dormir', 'ocho horas'], ['volver', 'a casa'], ['almorzar', 'en la cafetería'],
    ['encontrar', 'las llaves'], ['jugar', 'al fútbol'], ['pedir', 'una pizza'], ['servir', 'la cena'], ['repetir', 'la pregunta']];
  const PRET = [['hablar', 'con la profesora'], ['comer', 'en un restaurante'], ['escribir', 'un correo'], ['salir', 'con amigos'], ['abrir', 'la ventana'], ['visitar', 'el museo'],
    ['nadar', 'en el mar'], ['beber', 'jugo de naranja'], ['buscar', 'las llaves'], ['tocar', 'la guitarra'], ['llegar', 'tarde'], ['jugar', 'al tenis'], ['pagar', 'la cuenta'],
    ['empezar', 'el proyecto'], ['almorzar', 'en la cafetería'], ['practicar', 'el piano'], ['sacar', 'fotos'], ['dormir', 'nueve horas'], ['pedir', 'una pizza'],
    ['servir', 'la cena'], ['repetir', 'la pregunta'], ['ir', 'al cine'], ['tener', 'un examen'], ['estar', 'en casa'], ['hacer', 'la tarea'], ['poder', 'terminar el proyecto'],
    ['poner', 'la mesa'], ['decir', 'la verdad'], ['venir', 'a la fiesta'], ['dar', 'un paseo'], ['ver', 'una película'], ['traer', 'el almuerzo'], ['leer', 'un libro']];
  const FUTV = [['viajar', 'a México'], ['estudiar', 'en la biblioteca'], ['comer', 'con los abuelos'], ['ir', 'al cine'], ['tener', 'un examen'], ['hacer', 'un pastel'],
    ['poder', 'ayudar'], ['decir', 'la verdad'], ['poner', 'la mesa'], ['salir', 'con amigos'], ['venir', 'a la fiesta'], ['saber', 'la respuesta'], ['jugar', 'al fútbol'],
    ['comprar', 'un regalo'], ['visitar', 'a los abuelos'], ['escribir', 'un correo']];
  const CONDV = [['viajar', 'por el mundo'], ['comprar', 'una casa grande'], ['vivir', 'cerca de la playa'], ['ir', 'a Japón'], ['tener', 'un perro'], ['hacer', 'más deporte'],
    ['poder', 'aprender a tocar el piano'], ['salir', 'más con amigos'], ['venir', 'a visitarnos'], ['querer', 'aprender chino'], ['leer', 'más libros'], ['dormir', 'más'],
    ['poner', 'un piano en la sala'], ['estudiar', 'otro idioma']];
  const REFL = [['levantarse', 'a las siete'], ['ducharse', 'por la mañana'], ['lavarse', 'las manos'], ['cepillarse', 'los dientes'], ['vestirse', 'rápidamente'],
    ['acostarse', 'a las diez'], ['despertarse', 'temprano'], ['peinarse', 'antes de salir'], ['bañarse', 'en el mar'], ['sentarse', 'cerca de la ventana'],
    ['divertirse', 'en la fiesta'], ['dormirse', 'en el sofá']];

  // "What is the yo form of 'conocer' in the present?"
  const YO9 = PRES9.map(v => v[0]).filter(v => !['ser', 'ir', 'estar'].includes(v));
  const yoGen = () => {
    const inf = pick(YO9), f = conj(inf, 'pres'), a = f[0], reg = inf.slice(0, -2) + 'o';
    return mc(`What is the 'yo' form of '${inf}' in the present?`, a, wrongs(a, [reg, f[1], f[2], f[4]]), `Yo ${a} (${inf}).`);
  };
  // preterite yo spelling changes
  const SPELL = ['buscar', 'tocar', 'sacar', 'practicar', 'explicar', 'llegar', 'jugar', 'pagar', 'empezar', 'almorzar', 'cruzar', 'organizar'];
  const strip = s => s.replace('é', 'e');
  const spellGen = () => {
    const inf = pick(SPELL), f = conj(inf, 'pret'), a = f[0], st = inf.slice(0, -2);
    return mc(`What is the 'yo' form of '${inf}' in the preterite?`, a, wrongs(a, [st + 'é', f[2], strip(a)]),
      `-car → qué, -gar → gué, -zar → cé in the yo preterite: ${a}.`);
  };

  // English-cued tense choice (imperfect vs preterite)
  const ESUBJ = [['yo', 'I', 0, 'was'], ['tú', 'you', 1, 'were'], ['él', 'he', 2, 'was'], ['ella', 'she', 2, 'was'], ['nosotros', 'we', 3, 'were'], ['ellos', 'they', 4, 'were']];
  const IMPV = [['comer', 'eat', 'ate', 'eating', 'pizza', 'pizza'], ['jugar', 'play', 'played', 'playing', 'al fútbol', 'football'], ['leer', 'read', 'read', 'reading', 'un libro', 'a book'],
    ['hablar', 'talk', 'talked', 'talking', 'con la abuela', 'to Grandma'], ['ver', 'watch', 'watched', 'watching', 'la tele', 'TV'], ['escribir', 'write', 'wrote', 'writing', 'cartas', 'letters'],
    ['nadar', 'swim', 'swam', 'swimming', 'en el mar', 'in the sea'], ['estudiar', 'study', 'studied', 'studying', 'matemáticas', 'maths'],
    ['escuchar', 'listen', 'listened', 'listening', 'música', 'to music'], ['hacer', 'do', 'did', 'doing', 'la tarea', 'the homework'], ['ir', 'go', 'went', 'going', 'al parque', 'to the park'],
    ['cocinar', 'cook', 'cooked', 'cooking', 'la cena', 'dinner'], ['beber', 'drink', 'drank', 'drinking', 'jugo', 'juice'], ['correr', 'run', 'ran', 'running', 'en la playa', 'on the beach']];
  const impGen = () => {
    const [inf, base, past, ing, tEs, tEn] = pick(IMPV), [s, S, p, was] = pick(ESUBJ);
    const t = Math.floor(Math.random() * 4);
    let en, es, tense, why;
    if (t === 0) { en = `Yesterday ${S} ${past} ${tEn}.`; es = `Ayer ${s} ___ (${inf}) ${tEs}.`; tense = 'pret'; why = 'One finished action yesterday: preterite'; }
    else if (t === 1) { en = `Last Saturday ${S} ${past} ${tEn}.`; es = `El sábado pasado ${s} ___ (${inf}) ${tEs}.`; tense = 'pret'; why = 'One finished action: preterite'; }
    else if (t === 2) { en = `${cap(S)} used to ${base} ${tEn} every day.`; es = `Antes ${s} ___ (${inf}) ${tEs} todos los días.`; tense = 'imp'; why = "'Used to' is a past habit: imperfect"; }
    else { en = `${cap(S)} ${was} ${ing} ${tEn} when Mum arrived.`; es = `${cap(s)} ___ (${inf}) ${tEs} cuando llegó mamá.`; tense = 'imp'; why = "'Was ...ing' is an action in progress: imperfect"; }
    const a = conj(inf, tense)[p], other = conj(inf, tense === 'imp' ? 'pret' : 'imp')[p];
    const rest = wrongs(a, [conj(inf, 'pres')[p], conj(inf, 'fut')[p], conj(inf, 'cond')[p]].filter(x => x !== other));
    return mc(`"${en}" ${es}`, a, [other, ...rest.slice(0, 2)], `${why}: ${a}.`);
  };
  // English-cued future vs conditional
  const FCV = [['viajar', 'travel', 'a México', 'to Mexico'], ['hacer', 'do', 'la tarea', 'the homework'], ['tener', 'have', 'más tiempo', 'more time'],
    ['salir', 'go out', 'con amigos', 'with friends'], ['decir', 'tell', 'la verdad', 'the truth'], ['venir', 'come', 'a la fiesta', 'to the party'],
    ['comprar', 'buy', 'una casa grande', 'a big house'], ['comer', 'eat', 'más fruta', 'more fruit'], ['poner', 'set', 'la mesa', 'the table'],
    ['saber', 'know', 'la respuesta', 'the answer'], ['ir', 'go', 'al cine', 'to the cinema'], ['vivir', 'live', 'en Costa Rica', 'in Costa Rica']];
  const fcGen = () => {
    const [inf, base, tEs, tEn] = pick(FCV), [s, S, p] = pick(ESUBJ);
    const fut = Math.random() < 0.5, tense = fut ? 'fut' : 'cond';
    const a = conj(inf, tense)[p], other = conj(inf, fut ? 'cond' : 'fut')[p];
    const rest = wrongs(a, [conj(inf, 'imp')[p], conj(inf, 'pret')[p], conj(inf, 'pres')[p]].filter(x => x !== other));
    return mc(`"${cap(S)} ${fut ? 'will' : 'would'} ${base} ${tEn}." ${cap(s)} ___ (${inf}) ${tEs}.`, a, [other, ...rest.slice(0, 2)],
      `'${fut ? 'Will' : 'Would'}' needs the ${TN[tense]}: ${a}.`);
  };

  // ---------- numbers, time, dates ----------
  const UNITS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis',
    'veintisiete', 'veintiocho', 'veintinueve'];
  const TENS = { 3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa' };
  const num = n => n < 30 ? UNITS[n] : n === 100 ? 'cien' : TENS[Math.floor(n / 10)] + (n % 10 ? ' y ' + UNITS[n % 10] : '');
  const near = n => {
    const r = n >= 10 && n < 100 ? (n % 10) * 10 + Math.floor(n / 10) : -1;
    return [n + 10, n - 10, n + 1, n - 1, r, n + 20, n - 20].filter(x => x >= 0 && x <= 100 && x !== n);
  };
  const numGen = () => {
    const t = Math.floor(Math.random() * 3);
    if (t < 2) {
      const n = Math.floor(Math.random() * 101), w = wrongs(n, near(n));
      if (t === 0) return mc(`How do you write ${n} in Spanish?`, num(n), w.map(num), `${n} = ${num(n)}.`);
      return mc(`What number is '${num(n)}'?`, String(n), w.map(String), `'${num(n)}' = ${n}.`);
    }
    const plus = Math.random() < 0.5;
    let a = 2 + Math.floor(Math.random() * 49), b = 2 + Math.floor(Math.random() * 49);
    if (!plus && b > a) [a, b] = [b, a];
    if (!plus && a === b) a += 3;
    const n = plus ? a + b : a - b;
    return mc(`¿Cuánto es ${num(a)} ${plus ? 'más' : 'menos'} ${num(b)}?`, num(n), wrongs(n, near(n)).map(num),
      `${a} ${plus ? '+' : '−'} ${b} = ${n}: ${num(n)}.`);
  };
  const HW = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
  const MW = { 0: 'en punto', 5: 'y cinco', 10: 'y diez', 15: 'y cuarto', 20: 'y veinte', 30: 'y media' };
  const MINS = [0, 5, 10, 15, 20, 30];
  const say = (h, m) => (h === 1 ? 'Es la una ' : `Son las ${HW[h]} `) + MW[m];
  const clock = (h, m) => `${h}:${m < 10 ? '0' : ''}${m}`;
  const timeGen = () => {
    const h = 1 + Math.floor(Math.random() * 12), m = pick(MINS);
    const others = [];
    while (others.length < 3) {
      const c = pick([[h, pick(MINS)], [h % 12 + 1, m], [(h + 10) % 12 + 1, m], [1 + Math.floor(Math.random() * 12), pick(MINS)]]);
      if ((c[0] !== h || c[1] !== m) && !others.some(o => o[0] === c[0] && o[1] === c[1])) others.push(c);
    }
    if (Math.random() < 0.5) return mc(`What time is '${say(h, m)}'?`, clock(h, m), others.map(o => clock(...o)), `'${say(h, m)}' = ${clock(h, m)}.`);
    return mc(`How do you say ${clock(h, m)} in Spanish?`, say(h, m), others.map(o => say(...o)), `${clock(h, m)} = ${say(h, m)}.`);
  };
  const DAYS = [['lunes', 'Monday'], ['martes', 'Tuesday'], ['miércoles', 'Wednesday'], ['jueves', 'Thursday'], ['viernes', 'Friday'], ['sábado', 'Saturday'], ['domingo', 'Sunday']];
  const MONTHS = [['enero', 'January'], ['febrero', 'February'], ['marzo', 'March'], ['abril', 'April'], ['mayo', 'May'], ['junio', 'June'], ['julio', 'July'],
    ['agosto', 'August'], ['septiembre', 'September'], ['octubre', 'October'], ['noviembre', 'November'], ['diciembre', 'December']];
  const seqGen = (list, what) => () => {
    const i = Math.floor(Math.random() * list.length), n = list.length;
    const t = Math.floor(Math.random() * 3);
    if (t === 0) return vocab(list)();
    const after = t === 1, j = after ? (i + 1) % n : (i - 1 + n) % n;
    return mc(`Which ${what} comes ${after ? 'after' : 'before'} '${list[i][0]}'?`, list[j][0], wrongs(list[j][0], list.map(x => x[0]).filter(x => x !== list[i][0])),
      `${list[j][1]} comes ${after ? 'after' : 'before'} ${list[i][1]}: ${list[j][0]}.`);
  };
  const dateGen = () => {
    const d = 2 + Math.floor(Math.random() * 27), mi = Math.floor(Math.random() * 12);
    const ds = d => `el ${num(d)} de ${MONTHS[mi][0]}`;
    const a = `el ${num(d)} de ${MONTHS[mi][0]}`;
    const pool = [`el ${num(d)} de ${MONTHS[(mi + 1) % 12][0]}`, `el ${num(d)} de ${MONTHS[(mi + 11) % 12][0]}`,
      ds(d + 10 <= 28 ? d + 10 : d - 10), ds(d === 2 ? 3 : d - 1), ds(d + 1)];
    const en = `${d} ${MONTHS[mi][1]}`;
    return mc(`How do you say the date ${en} in Spanish?`, a, wrongs(a, pool), `${en} = ${a}.`);
  };

  // ---------- nouns and adjectives ----------
  const NOUNS = [['libro', 'm', 'libros'], ['casa', 'f', 'casas'], ['mesa', 'f', 'mesas'], ['perro', 'm', 'perros'], ['ciudad', 'f', 'ciudades'],
    ['problema', 'm', 'problemas'], ['mano', 'f', 'manos'], ['día', 'm', 'días'], ['mapa', 'm', 'mapas'], ['lápiz', 'm', 'lápices'], ['papel', 'm', 'papeles'],
    ['flor', 'f', 'flores'], ['canción', 'f', 'canciones'], ['universidad', 'f', 'universidades'], ['tema', 'm', 'temas'], ['idioma', 'm', 'idiomas'],
    ['clase', 'f', 'clases'], ['noche', 'f', 'noches'], ['árbol', 'm', 'árboles'], ['reloj', 'm', 'relojes'], ['mujer', 'f', 'mujeres'], ['hombre', 'm', 'hombres'],
    ['lección', 'f', 'lecciones'], ['examen', 'm', 'exámenes'], ['autobús', 'm', 'autobuses'], ['luz', 'f', 'luces'], ['pez', 'm', 'peces'], ['mes', 'm', 'meses'],
    ['país', 'm', 'países'], ['tren', 'm', 'trenes'], ['foto', 'f', 'fotos'], ['programa', 'm', 'programas'], ['calle', 'f', 'calles'], ['ventana', 'f', 'ventanas'],
    ['sofá', 'm', 'sofás'], ['nariz', 'f', 'narices'], ['profesor', 'm', 'profesores'], ['actriz', 'f', 'actrices']];
  const artGen = () => {
    const [sg, g, pl] = pick(NOUNS), plural = Math.random() < 0.4, def = Math.random() < 0.6;
    const set = def ? ['el', 'la', 'los', 'las'] : ['un', 'una', 'unos', 'unas'];
    const a = set[(g === 'f' ? 1 : 0) + (plural ? 2 : 0)];
    const n = plural ? pl : sg;
    const tip = ['problema', 'día', 'mapa', 'tema', 'idioma', 'programa'].includes(sg) ? ' (an exception to the -a rule)' : ['mano', 'foto'].includes(sg) ? ' (an exception to the -o rule)' : '';
    return mc(`Which ${def ? 'definite' : 'indefinite'} article goes with '${n}'?`, a, set.filter(x => x !== a),
      `'${sg}' is ${g === 'f' ? 'feminine' : 'masculine'}${tip}: ${a} ${n}.`);
  };
  const COL = [['rojo', 'red'], ['blanco', 'white'], ['negro', 'black'], ['nuevo', 'new'], ['viejo', 'old'], ['bonito', 'pretty'], ['pequeño', 'small']];
  const PEO = [['alto'], ['bajo'], ['simpático'], ['divertido']];
  const THINGS = [['el libro', 'm', 0], ['la casa', 'f', 0], ['los zapatos', 'm', 1], ['las camisetas', 'f', 1], ['el sofá', 'm', 0], ['la mochila', 'f', 0], ['los lápices', 'm', 1], ['las sillas', 'f', 1]];
  const PEOPLE = [['el chico', 'm', 0], ['la chica', 'f', 0], ['mis hermanos', 'm', 1], ['mis tías', 'f', 1], ['el profesor', 'm', 0], ['la profesora', 'f', 0], ['mis primos', 'm', 1], ['las niñas', 'f', 1]];
  const ABSTR = [['el examen', 'm', 0], ['la tarea', 'f', 0], ['los libros', 'm', 1], ['las clases', 'f', 1], ['el juego', 'm', 0], ['las preguntas', 'f', 1]];
  const adjGen = () => {
    const people = Math.random() < 0.4;
    const adj = people ? pick(PEO)[0] : pick(COL)[0], [n, g, pl] = people ? pick(PEOPLE) : pick(THINGS);
    const st = adj.slice(0, -1), forms = [st + 'o', st + 'a', st + 'os', st + 'as'];
    const a = forms[(g === 'f' ? 1 : 0) + (pl ? 2 : 0)];
    return mc(`${cap(n)} ${pl ? 'son' : 'es'} ___ (${adj}).`, a, forms.filter(x => x !== a),
      `'${n}' is ${g === 'f' ? 'feminine' : 'masculine'} ${pl ? 'plural' : 'singular'}: ${a}.`);
  };
  const ADJ2 = [['grande', 'grandes', ['granda', 'grandas', 'grandos'], THINGS], ['verde', 'verdes', ['verda', 'verdas', 'verdos'], THINGS],
    ['azul', 'azules', ['azula', 'azulas', 'azuls'], THINGS], ['inteligente', 'inteligentes', ['inteligenta', 'inteligentas', 'inteligentos'], PEOPLE],
    ['joven', 'jóvenes', ['jóvena', 'jóvenas', 'jóvens'], PEOPLE], ['feliz', 'felices', ['feliza', 'felizas', 'felizes'], PEOPLE],
    ['interesante', 'interesantes', ['interesanta', 'interesantas', 'interesantos'], ABSTR], ['fácil', 'fáciles', ['fácila', 'fácilas', 'fácils'], ABSTR],
    ['difícil', 'difíciles', ['difícila', 'difícilas', 'difícils'], ABSTR]];
  const adj2Gen = () => {
    const [sg, pl, bad, nouns] = pick(ADJ2), [n, , isPl] = pick(nouns);
    const a = isPl ? pl : sg;
    return mc(`${cap(n)} ${isPl ? 'son' : 'es'} ___ (${sg}).`, a, [isPl ? sg : pl, ...shuffle(bad.slice()).slice(0, 2)],
      `'${sg}' has the same form for masculine and feminine; plural ${pl}: ${a}.`);
  };

  // ---------- gustar-type verbs and object pronouns ----------
  const EXP = [['A mí', 'me'], ['A ti', 'te'], ['A él', 'le'], ['A ella', 'le'], ['A usted', 'le'], ['A nosotros', 'nos'], ['A ellos', 'les'], ['A ellas', 'les'],
    ['A mis padres', 'les'], ['A mi hermano', 'le'], ['A Ana', 'le'], ['A ustedes', 'les']];
  const LIKES = [['el fútbol', 0], ['la música', 0], ['leer', 0], ['los videojuegos', 1], ['las matemáticas', 1], ['los perros', 1], ['la pizza', 0],
    ['las películas de terror', 1], ['nadar', 0], ['el chocolate', 0], ['los gatos', 1], ['la historia', 0]];
  const HURTS = [['la cabeza', 0], ['los pies', 1], ['el estómago', 0], ['las piernas', 1], ['la garganta', 0], ['los ojos', 1], ['la espalda', 0]];
  const GV = [['gustar', 'gusta', 'gustan', 'gusto', 'gustas', LIKES], ['encantar', 'encanta', 'encantan', 'encanto', 'encantas', LIKES],
    ['interesar', 'interesa', 'interesan', 'intereso', 'interesas', LIKES], ['doler', 'duele', 'duelen', 'duelo', 'dueles', HURTS]];
  const gustarGen = () => {
    const [inf, s3, p3, y, t, things] = pick(GV), [e, pr] = pick(EXP), [th, pl] = pick(things);
    if (Math.random() < 0.5) {
      const a = pl ? p3 : s3;
      return mc(`${e} ${pr} ___ (${inf}) ${th}.`, a, [pl ? s3 : p3, y, t],
        `The verb agrees with '${th}' (${pl ? 'plural' : 'singular'}): ${a}.`);
    }
    return mc(`${e} ___ ${pl ? p3 : s3} ${th}.`, pr, wrongs(pr, ['me', 'te', 'le', 'nos', 'les']), `'${e}' goes with '${pr}'.`);
  };
  const DO = [['el libro', 'lo'], ['la tarea', 'la'], ['los zapatos', 'los'], ['las llaves', 'las'], ['el pastel', 'lo'], ['la pizza', 'la'], ['los boletos', 'los'],
    ['las fotos', 'las'], ['el regalo', 'lo'], ['la camisa', 'la'], ['los platos', 'los'], ['las galletas', 'las']];
  const DOV = [['¿Tienes', 'tengo'], ['¿Quieres', 'quiero'], ['¿Ves', 'veo'], ['¿Necesitas', 'necesito'], ['¿Compras', 'compro']];
  const doGen = () => {
    const [n, a] = pick(DO), [q, r] = pick(DOV);
    return mc(`${q} ${n}? Sí, ___ ${r}.`, a, ['lo', 'la', 'los', 'las'].filter(x => x !== a), `'${n}' becomes '${a}'.`);
  };

  // prepositions of place
  const POS = [['debajo de', 'under'], ['encima de', 'on top of'], ['al lado de', 'next to'], ['delante de', 'in front of'], ['detrás de', 'behind'],
    ['cerca de', 'near'], ['lejos de', 'far from'], ['dentro de', 'inside']];
  const OBJ1 = [['el gato', 'the cat'], ['el libro', 'the book'], ['la mochila', 'the bag'], ['el perro', 'the dog'], ['la pelota', 'the ball']];
  const OBJ2 = [['la mesa', 'the table'], ['la cama', 'the bed'], ['la silla', 'the chair'], ['la caja', 'the box'], ['la puerta', 'the door']];
  const posGen = () => {
    const [ps, pe] = pick(POS), [a1, e1] = pick(OBJ1), [a2, e2] = pick(OBJ2);
    return mc(`"${cap(e1)} is ${pe} ${e2}." ${cap(a1)} está ___ ${a2}.`, ps, wrongs(ps, POS.map(x => x[0])), `'${pe}' = ${ps}.`);
  };

  // ---------- vocabulary lists (no synonyms inside a list) ----------
  const FAMILY = [['madre', 'mother'], ['padre', 'father'], ['hermano', 'brother'], ['hermana', 'sister'], ['abuelo', 'grandfather'], ['abuela', 'grandmother'],
    ['tío', 'uncle'], ['tía', 'aunt'], ['primo', 'cousin (boy)'], ['prima', 'cousin (girl)'], ['hijo', 'son'], ['hija', 'daughter'], ['padres', 'parents'],
    ['perro', 'dog'], ['gato', 'cat'], ['cocina', 'kitchen'], ['baño', 'bathroom'], ['jardín', 'garden'], ['dormitorio', 'bedroom'], ['comedor', 'dining room'],
    ['alto', 'tall'], ['bajo', 'short (height)'], ['simpático', 'nice or friendly'], ['antipático', 'unfriendly'], ['divertido', 'funny or fun'], ['perezoso', 'lazy'],
    ['trabajador', 'hard-working'], ['tímido', 'shy'], ['inteligente', 'clever'], ['rubio', 'blond'], ['pelo', 'hair'], ['ojos', 'eyes'], ['ventana', 'window'], ['puerta', 'door']];
  const SCHOOL = [['matemáticas', 'maths'], ['ciencias', 'science'], ['historia', 'history'], ['geografía', 'geography'], ['inglés', 'English'], ['arte', 'art'],
    ['música', 'music'], ['educación física', 'PE'], ['libro', 'book'], ['cuaderno', 'exercise book'], ['lápiz', 'pencil'], ['bolígrafo', 'pen'], ['mochila', 'school bag'],
    ['regla', 'ruler'], ['calculadora', 'calculator'], ['tijeras', 'scissors'], ['biblioteca', 'library'], ['nadar', 'to swim'], ['bailar', 'to dance'], ['cantar', 'to sing'],
    ['leer', 'to read'], ['dibujar', 'to draw'], ['correr', 'to run'], ['montar en bicicleta', 'to ride a bike'], ['ver la tele', 'to watch TV'],
    ['escuchar música', 'to listen to music'], ['salir con amigos', 'to go out with friends'], ['la tarea', 'homework'], ['el recreo', 'break time']];
  const FOOD = [['manzana', 'apple'], ['naranja', 'orange'], ['fresa', 'strawberry'], ['uva', 'grape'], ['pan', 'bread'], ['queso', 'cheese'], ['leche', 'milk'],
    ['agua', 'water'], ['pollo', 'chicken'], ['pescado', 'fish (to eat)'], ['arroz', 'rice'], ['huevo', 'egg'], ['carne', 'meat'], ['ensalada', 'salad'], ['jugo', 'juice'],
    ['zanahoria', 'carrot'], ['lechuga', 'lettuce'], ['helado', 'ice cream'], ['pastel', 'cake'], ['galleta', 'biscuit or cookie'], ['sopa', 'soup'], ['azúcar', 'sugar'],
    ['sal', 'salt'], ['frijoles', 'beans'], ['cuchara', 'spoon'], ['tenedor', 'fork'], ['cuchillo', 'knife'], ['tienda', 'shop'], ['mercado', 'market'], ['dinero', 'money']];
  const HEALTH = [['la cabeza', 'head'], ['el estómago', 'stomach'], ['la garganta', 'throat'], ['la espalda', 'back (body)'], ['el brazo', 'arm'], ['la pierna', 'leg'],
    ['el pie', 'foot'], ['la mano', 'hand'], ['la boca', 'mouth'], ['la fiebre', 'fever'], ['la tos', 'cough'], ['el resfriado', 'a cold (illness)'],
    ['la receta', 'prescription'], ['la farmacia', 'pharmacy'], ['sano', 'healthy'], ['enfermo', 'ill'], ['el dolor', 'pain'], ['descansar', 'to rest'],
    ['la enfermera', 'nurse'], ['estornudar', 'to sneeze']];
  const TRAVEL = [['el aeropuerto', 'airport'], ['el pasaporte', 'passport'], ['la maleta', 'suitcase'], ['el boleto', 'ticket'], ['el vuelo', 'flight'],
    ['el viaje', 'trip'], ['la playa', 'beach'], ['la estación', 'station'], ['el equipaje', 'luggage'], ['la llegada', 'arrival'], ['la salida', 'departure'],
    ['alojarse', 'to stay (in a hotel)'], ['el mapa', 'map'], ['la frontera', 'border'], ['el barco', 'boat'], ['el avión', 'plane'], ['la reserva', 'booking'],
    ['perder el tren', 'to miss the train']];
  const ENV = [['el medio ambiente', 'environment'], ['la contaminación', 'pollution'], ['reciclar', 'to recycle'], ['la basura', 'rubbish'],
    ['el calentamiento global', 'global warming'], ['el bosque', 'forest'], ['la selva', 'rainforest'], ['el río', 'river'], ['la energía solar', 'solar energy'],
    ['malgastar', 'to waste'], ['ahorrar', 'to save (money or energy)'], ['proteger', 'to protect'], ['apagar', 'to switch off'], ['el cambio climático', 'climate change'],
    ['la sequía', 'drought'], ['la inundación', 'flood'], ['en peligro de extinción', 'endangered']];
  const TECH = [['la pantalla', 'screen'], ['el teclado', 'keyboard'], ['la contraseña', 'password'], ['descargar', 'to download'], ['el correo electrónico', 'email'],
    ['el celular', 'mobile phone'], ['la red social', 'social network'], ['la computadora', 'computer'], ['la impresora', 'printer'], ['el archivo', 'file'],
    ['guardar', 'to save (a file)'], ['el enlace', 'link'], ['la aplicación', 'app'], ['el cargador', 'charger'], ['la batería', 'battery'],
    ['los auriculares', 'headphones'], ['borrar', 'to delete']];

  // ---------- banks ----------
  const BASICS = [
    ["What does 'Buenos días' mean?", 'Good morning', 'Good afternoon', 'Good night', 'Goodbye', "'Buenos días' is used in the morning."],
    ["What does 'Buenas tardes' mean?", 'Good afternoon', 'Good morning', 'See you soon', 'Good luck', "'Buenas tardes' is for the afternoon."],
    ["What does 'Buenas noches' mean?", 'Good evening or good night', 'Good morning', 'Good afternoon', 'See you tomorrow', "'Buenas noches' is used in the evening and at night."],
    ["How do you say 'See you tomorrow'?", 'Hasta mañana', 'Hasta luego', 'Buenos días', 'Mucho gusto', "'Mañana' means tomorrow."],
    ["What does '¿Cómo te llamas?' mean?", 'What is your name?', 'How are you?', 'Where are you from?', 'How old are you?', "'Llamarse' means to be called."],
    ["What does '¿De dónde eres?' mean?", 'Where are you from?', 'Where do you live?', 'What is your name?', 'Where are you going?', "'De dónde' means from where."],
    ["What does '¿Cuántos años tienes?' mean?", 'How old are you?', 'How many brothers do you have?', 'What time is it?', 'When is your birthday?', 'In Spanish you have years: tener años.'],
    ["Which is a reply to '¿Cómo estás?'", 'Muy bien, gracias', 'Me llamo Ana', 'Tengo doce años', 'Soy de Nassau', "'¿Cómo estás?' asks how you are."],
    ["What does 'Mucho gusto' mean?", 'Nice to meet you', 'Thank you very much', 'I like it a lot', 'Excuse me', "You say 'Mucho gusto' when you meet someone."],
    ["How do you say 'please'?", 'Por favor', 'De nada', 'Gracias', 'Perdón', "'Por favor' means please."],
    ["What does 'De nada' mean?", "You're welcome", 'Thank you', 'Please', 'Sorry', "'De nada' is the reply to 'gracias'."],
    ["What does 'Me llamo Carlos' mean?", 'My name is Carlos', 'I am calling Carlos', 'I live with Carlos', 'Carlos is my friend', "'Me llamo' means my name is."],
    ["What does 'Lo siento' mean?", "I'm sorry", 'I feel good', "I don't know", 'I understand', "'Lo siento' is an apology."],
    ["What does 'No entiendo' mean?", "I don't understand", "I don't know", "I don't have it", "I'm not going", "'Entender' means to understand."],
    ["What does 'Hasta luego' mean?", 'See you later', 'See you tomorrow', 'Good night', 'Hello', "'Luego' means later."],
    ["How do you politely ask your teacher 'How are you?'", '¿Cómo está usted?', '¿Cómo te llamas?', '¿Cuántos años tienes?', '¿De dónde eres?', "Use 'usted' to be polite with adults."],
    ["What does '¿Qué tal?' mean?", "How's it going?", "What's that?", 'What time is it?', 'Which one?', "'¿Qué tal?' is a friendly way to ask how someone is."],
    ["What does 'Tengo doce años' mean?", 'I am twelve years old', 'I have twelve books', "It is twelve o'clock", 'I have twelve brothers', 'Tener + años gives your age.'],
    ["What does 'Soy de las Bahamas' mean?", 'I am from the Bahamas', 'I live near the Bahamas', 'I am going to the Bahamas', 'I like the Bahamas', "'Ser de' says where you are from."],
    ["What does 'pero' mean?", 'but', 'and', 'or', 'because', "'Pero' means but."],
    ["What does 'y' mean?", 'and', 'or', 'but', 'with', "'Y' means and."],
    ["What does 'porque' mean?", 'because', 'why', 'so', 'but', "'Porque' (one word) means because."],
    ["What does '¿Por qué?' mean?", 'Why?', 'Because', 'What?', 'Where?', "'¿Por qué?' (two words) asks why."],
    ["What does '¿Dónde?' mean?", 'Where?', 'When?', 'Who?', 'How?', "'Dónde' means where."],
    ["What does '¿Cuándo?' mean?", 'When?', 'Where?', 'How much?', 'Who?', "'Cuándo' means when."],
    ["What does '¿Quién?' mean?", 'Who?', 'What?', 'Which?', 'Why?', "'Quién' means who."],
    ["What is a polite reply to 'Gracias'?", 'De nada', 'Por favor', 'Lo siento', 'Hola', "'De nada' means you're welcome."],
    ["What does 'Abre el libro' mean?", 'Open the book', 'Close the book', 'Read the book', 'Buy the book', "'Abrir' means to open."],
    ["What does 'Escucha' mean in class?", 'Listen', 'Write', 'Look', 'Speak', "'Escuchar' means to listen."],
    ["What does '¿Puedo ir al baño?' mean?", 'May I go to the toilet?', 'Where is the toilet?', 'Can I have a drink?', 'May I open the window?', "'Puedo' means I can or may."],
    ["How do you say 'Excuse me' to get past someone?", 'Con permiso', 'De nada', 'Mucho gusto', 'Buenas noches', "'Con permiso' is used to get past someone."],
    ["What does '¿Cómo se dice dog en español?' mean?", 'How do you say dog in Spanish?', 'Do you have a dog?', 'What is your dog called?', 'Is a dog Spanish?', "'¿Cómo se dice...?' asks how to say something."],
    ["What does 'Más despacio, por favor' mean?", 'More slowly, please', 'Louder, please', 'Again, please', 'Quickly, please', "'Despacio' means slowly."],
    ["What does 'Bienvenidos' mean?", 'Welcome', 'Goodbye', 'Good luck', 'Well done', "'Bienvenidos' greets people arriving."],
  ];
  const NUMB = [
    ["What does '¿Qué hora es?' mean?", 'What time is it?', 'What day is it?', 'How old are you?', 'What is the date?', "'Hora' means hour or time."],
    ["What does '¿Cuál es la fecha de hoy?' mean?", "What is today's date?", 'What time is it?', 'What day is tomorrow?', 'When is your birthday?', "'Fecha' means date."],
    ["What does 'ayer' mean?", 'yesterday', 'tomorrow', 'today', 'tonight', "'Ayer' means yesterday."],
    ["What does 'hoy' mean?", 'today', 'tomorrow', 'yesterday', 'now', "'Hoy' means today."],
    ["What does 'el fin de semana' mean?", 'the weekend', 'the end of the month', 'the week before', 'every week', "'Fin' means end: the end of the week."],
    ["What does '¿Cuándo es tu cumpleaños?' mean?", 'When is your birthday?', 'How old are you?', "What is today's date?", 'What did you get for your birthday?', "'Cumpleaños' means birthday."],
    ['In Spanish, days and months are written...', 'with a small letter', 'with a capital letter', 'in italics', 'in capitals', 'Lunes, enero: no capital letters in Spanish.'],
    ["Which season is 'el verano'?", 'summer', 'winter', 'spring', 'autumn', "'El verano' is summer."],
    ["Which season is 'el invierno'?", 'winter', 'summer', 'spring', 'autumn', "'El invierno' is winter."],
    ["Which season is 'la primavera'?", 'spring', 'summer', 'winter', 'autumn', "'La primavera' is spring."],
    ["Which season is 'el otoño'?", 'autumn', 'summer', 'winter', 'spring', "'El otoño' is autumn."],
    ["What does 'a mediodía' mean?", 'at midday', 'at midnight', 'in the morning', 'at half past', "'Mediodía' is midday."],
    ["What does 'Es la una' mean?", "It is one o'clock", 'It is the first', 'It is one person', 'It is Monday', "'Es la una' tells the time: 1:00."],
    ["What does 'la semana que viene' mean?", 'next week', 'last week', 'this week', 'every week', "'Que viene' means coming: next week."],
    ["What does 'el mes pasado' mean?", 'last month', 'next month', 'this month', 'every month', "'Pasado' means last."],
  ];
  const FAMB = [
    ['La madre de mi madre es mi ___.', 'abuela', 'tía', 'hermana', 'prima', "Your mother's mother is your grandmother."],
    ['El hermano de mi padre es mi ___.', 'tío', 'abuelo', 'primo', 'hijo', "Your father's brother is your uncle."],
    ['La hija de mi tía es mi ___.', 'prima', 'hermana', 'sobrina', 'abuela', "Your aunt's daughter is your cousin."],
    ['El padre de mi padre es mi ___.', 'abuelo', 'tío', 'primo', 'hermano', "Your father's father is your grandfather."],
    ['La hermana de mi madre es mi ___.', 'tía', 'abuela', 'prima', 'hija', "Your mother's sister is your aunt."],
    ['El hijo de mi tío es mi ___.', 'primo', 'hermano', 'abuelo', 'padre', "Your uncle's son is your cousin."],
    ['Los padres de mis padres son mis ___.', 'abuelos', 'tíos', 'primos', 'hermanos', "Your parents' parents are your grandparents."],
    ["What does 'Tengo el pelo rubio' mean?", 'I have blond hair', 'I have brown hair', 'I have long hair', 'I have curly hair', "'Rubio' means blond."],
    ["What does 'Tiene los ojos azules' mean?", 'He or she has blue eyes', 'He or she has green eyes', 'He or she has brown eyes', 'He or she has big eyes', "'Azul' means blue."],
    ["What does 'Mi hermana es muy simpática' mean?", 'My sister is very nice', 'My sister is very tall', 'My sister is very funny', 'My sister is very lazy', "'Simpático' means nice or friendly."],
    ['Which room do you cook in?', 'la cocina', 'el baño', 'el dormitorio', 'el jardín', "'La cocina' is the kitchen."],
    ["What does 'Hay tres dormitorios en mi casa' mean?", 'There are three bedrooms in my house', 'I have three brothers at home', 'My house has three floors', 'There are three bathrooms in my house', "'Hay' means there is or there are."],
    ["What does '¿Cuántos hermanos tienes?' mean?", 'How many brothers and sisters do you have?', 'How old is your brother?', 'Where does your brother live?', 'What is your brother called?', "'Hermanos' can mean brothers and sisters."],
    ["What does 'Soy hijo único' mean?", 'I am an only child', 'I am the oldest child', 'I am a twin', 'I have one son', "'Único' means only."],
    ["What is the opposite of 'alto' for a person?", 'bajo', 'largo', 'rubio', 'joven', "'Alto' is tall; 'bajo' is short."],
    ["What is the opposite of 'trabajador'?", 'perezoso', 'simpático', 'inteligente', 'divertido', "Hard-working is the opposite of lazy."],
    ["What is the opposite of 'simpático'?", 'antipático', 'tímido', 'trabajador', 'alto', "'Antipático' means unfriendly."],
    ["What does 'Vivo en una casa grande' mean?", 'I live in a big house', 'I live in a small house', 'My house is old', 'I want a big house', "'Grande' means big."],
  ];
  const SCHB = [
    ["What does 'Me gusta la música' mean?", 'I like music', 'I play music', 'I listen to music', "I don't like music", "'Me gusta' means I like."],
    ["What does 'No me gustan las matemáticas' mean?", "I don't like maths", 'I like maths', 'Maths is easy', "I don't have maths", "'No me gustan' means I don't like."],
    ["What does 'Mi asignatura favorita es el arte' mean?", 'My favourite subject is art', 'My favourite teacher teaches art', 'I have art today', 'Art is difficult', "'Asignatura' means school subject."],
    ["What does 'el horario' mean?", 'the timetable', 'the hour', 'the classroom', 'the uniform', "'El horario' is the timetable."],
    ["Which word completes: ___ al fútbol (I play football)?", 'Juego', 'Toco', 'Hago', 'Pongo', 'Jugar is for sports and games.'],
    ["Which word completes: ___ el piano (I play the piano)?", 'Toco', 'Juego', 'Hago', 'Pongo', 'Tocar is for musical instruments.'],
    ["What does 'los fines de semana' mean?", 'at weekends', 'on weekdays', 'every evening', 'after school', "'Fin de semana' is the weekend."],
    ["What does 'después del colegio' mean?", 'after school', 'before school', 'at school', 'during school', "'Después de' means after."],
    ["What does 'Es aburrido' mean?", "It's boring", "It's fun", "It's easy", "It's useful", "'Aburrido' means boring."],
    ["What does 'Es fácil' mean?", "It's easy", "It's difficult", "It's fun", "It's fast", "'Fácil' means easy."],
    ["What does '¿Qué haces en tu tiempo libre?' mean?", 'What do you do in your free time?', 'What time are you free?', 'What do you do at school?', 'When is your free day?', "'Tiempo libre' is free time."],
    ["What does 'Toco la guitarra' mean?", 'I play the guitar', 'I buy a guitar', 'I listen to the guitar', 'I have a guitar', 'Tocar is to play an instrument.'],
    ["What does 'nunca' mean?", 'never', 'always', 'sometimes', 'often', "'Nunca' means never."],
    ["What does 'a veces' mean?", 'sometimes', 'never', 'always', 'every day', "'A veces' means sometimes."],
  ];
  const FOODB = [
    ["What does '¿Cuánto cuesta?' mean?", 'How much does it cost?', 'How many are there?', 'What is it?', 'Where is it?', "'Costar' means to cost."],
    ["What does 'La cuenta, por favor' mean?", 'The bill, please', 'The menu, please', 'A table, please', 'Water, please', "'La cuenta' is the bill."],
    ["What does 'Tengo hambre' mean?", "I'm hungry", "I'm thirsty", "I'm full", "I'm tired", "'Hambre' is hunger."],
    ["What does 'Tengo sed' mean?", "I'm thirsty", "I'm hungry", "I'm hot", "I'm sleepy", "'Sed' is thirst."],
    ['Which one is a drink?', 'el jugo', 'el pan', 'el queso', 'el arroz', "'Jugo' is juice."],
    ['Which one is a fruit?', 'la fresa', 'la zanahoria', 'el pollo', 'el queso', "'Fresa' is strawberry."],
    ['Which one is a vegetable?', 'la zanahoria', 'la manzana', 'el queso', 'la leche', "'Zanahoria' is carrot."],
    ["What is 'el desayuno'?", 'breakfast', 'lunch', 'dinner', 'a snack', "'El desayuno' is breakfast."],
    ["What is 'la cena'?", 'dinner', 'breakfast', 'lunch', 'dessert', "'La cena' is the evening meal."],
    ["What is 'el almuerzo'?", 'lunch', 'breakfast', 'dinner', 'dessert', "'El almuerzo' is lunch."],
    ["What does 'barato' mean?", 'cheap', 'expensive', 'delicious', 'fresh', "'Barato' means cheap."],
    ["What does 'caro' mean?", 'expensive', 'cheap', 'tasty', 'small', "'Caro' means expensive."],
    ["What does 'Quisiera un jugo de naranja' mean?", 'I would like an orange juice', 'I want to buy an orange', 'I have an orange juice', 'I made an orange juice', "'Quisiera' is a polite 'I would like'."],
    ["What is 'una botella de agua'?", 'a bottle of water', 'a glass of water', 'a jug of water', 'a cup of water', "'Botella' means bottle."],
    ["What is 'un kilo de manzanas'?", 'a kilo of apples', 'a kilo of oranges', 'a bag of apples', 'an apple pie', "'Manzanas' are apples."],
    ['Where do you buy bread?', 'en la panadería', 'en la carnicería', 'en la librería', 'en la farmacia', "'Pan' is bread, so 'panadería' is the bakery."],
    ["What does 'Soy vegetariano' mean?", 'I am vegetarian', 'I eat lots of fruit', 'I sell vegetables', 'I am hungry', "'Vegetariano' means vegetarian."],
  ];
  const PLUR = [
    ["What is the plural of 'lápiz'?", 'lápices', 'lápizes', 'lápizs', 'lápiz', 'Z changes to C before -es: lápices.'],
    ["What is the plural of 'canción'?", 'canciones', 'canciónes', 'cancións', 'cancionas', 'Add -es and drop the accent: canciones.'],
    ["What is the plural of 'examen'?", 'exámenes', 'exámens', 'examens', 'examenos', 'Add -es and add an accent: exámenes.'],
    ["What is the plural of 'autobús'?", 'autobuses', 'autobúses', 'autobúss', 'autobús', 'Add -es and drop the accent: autobuses.'],
    ["What is the plural of 'luz'?", 'luces', 'luzes', 'luzs', 'luz', 'Z changes to C before -es: luces.'],
    ["What is the plural of 'pez'?", 'peces', 'pezes', 'pezs', 'pez', 'Z changes to C before -es: peces.'],
    ["What is the plural of 'ciudad'?", 'ciudades', 'ciudads', 'ciudadas', 'ciudad', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'flor'?", 'flores', 'flors', 'floras', 'flor', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'tren'?", 'trenes', 'trens', 'trenas', 'tren', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'reloj'?", 'relojes', 'relojs', 'relojas', 'reloj', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'mujer'?", 'mujeres', 'mujers', 'mujeras', 'mujer', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'papel'?", 'papeles', 'papels', 'papelas', 'papel', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'lección'?", 'lecciones', 'lecciónes', 'leccións', 'lecciónas', 'Add -es and drop the accent: lecciones.'],
    ["What is the plural of 'actriz'?", 'actrices', 'actrizes', 'actrizs', 'actriz', 'Z changes to C before -es: actrices.'],
    ["What is the plural of 'mes'?", 'meses', 'mess', 'mes', 'meces', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'casa'?", 'casas', 'cases', 'casaes', 'casa', 'Words ending in a vowel add -s.'],
    ["What is the plural of 'árbol'?", 'árboles', 'árbols', 'árbolas', 'árbol', 'Words ending in a consonant add -es.'],
    ["What is the plural of 'profesor'?", 'profesores', 'profesors', 'profesoros', 'profesor', 'Words ending in a consonant add -es.'],
    ["What does 'unos libros' mean?", 'some books', 'one book', 'the books', 'a book', "'Unos' means some."],
    ["Which word means 'the' for a feminine plural noun?", 'las', 'los', 'la', 'unas', 'Las is the feminine plural definite article.'],
    ['Most nouns ending in -o are...', 'masculine', 'feminine', 'plural', 'verbs', 'el libro, el perro: -o is usually masculine.'],
    ['Most nouns ending in -ción are...', 'feminine', 'masculine', 'plural', 'verbs', 'la canción, la lección: -ción is feminine.'],
  ];
  const ADJB = [
    ['Mi madre es ___ (español).', 'española', 'español', 'españolo', 'españoles', 'Nationalities ending in a consonant add -a for feminine.'],
    ['Mis tías son ___ (inglés).', 'inglesas', 'ingleses', 'inglés', 'inglésas', 'Feminine plural: inglesas (no accent).'],
    ['Mi abuela es muy ___ (trabajador).', 'trabajadora', 'trabajador', 'trabajadoras', 'trabajadores', "Adjectives ending in -or add -a: trabajadora."],
    ["Which is correct for 'a red book'?", 'un libro rojo', 'un rojo libro', 'un libro roja', 'una libro rojo', 'Colours go after the noun and agree with it.'],
    ["Which is correct for 'the white houses'?", 'las casas blancas', 'las blancas casas', 'los casas blancos', 'las casas blancos', 'Feminine plural noun, feminine plural adjective.'],
    ["Which is correct for 'a tall girl'?", 'una chica alta', 'una alta chica', 'un chica alto', 'una chica alto', 'Chica is feminine: una chica alta.'],
    ['Mis hermanos son ___ (simpático).', 'simpáticos', 'simpático', 'simpáticas', 'simpática', 'Masculine plural: simpáticos.'],
    ['Las películas son ___ (aburrido).', 'aburridas', 'aburridos', 'aburrida', 'aburrido', 'Feminine plural: aburridas.'],
    ['Mi hermana y mi madre son ___ (alto).', 'altas', 'altos', 'alta', 'alto', 'Two females: feminine plural.'],
    ['Mi hermano y mi hermana son ___ (alto).', 'altos', 'altas', 'alto', 'alta', 'A mixed group uses the masculine plural.'],
    ["Which word means 'my' before a plural noun?", 'mis', 'mi', 'mío', 'mía', "Mis libros: 'mis' is for plural nouns."],
    ["Which is correct for 'our house'?", 'nuestra casa', 'nuestro casa', 'nuestras casa', 'nuestros casa', 'Nuestro agrees with casa (feminine): nuestra.'],
  ];
  const PRES7B = [
    ["What does 'Vivimos en Nassau' mean?", 'We live in Nassau', 'They live in Nassau', 'I live in Nassau', 'We visit Nassau', '-imos is the nosotros ending.'],
    ["What does 'Hablas inglés' mean?", 'You speak English', 'I speak English', 'He speaks English', 'We speak English', '-as is the tú ending.'],
    ["What does 'Comen pizza' mean?", 'They eat pizza', 'He eats pizza', 'We eat pizza', 'I eat pizza', '-en is the ellos ending for -er verbs.'],
    ["What does 'Escribo un correo' mean?", 'I write an email', 'He writes an email', 'You write an email', 'We write an email', '-o is the yo ending.'],
    ['What is the infinitive ending of comer?', '-er', '-ar', '-ir', '-or', 'Comer is an -er verb.'],
    ['Which verb is an -ir verb?', 'vivir', 'comer', 'hablar', 'beber', 'Vivir ends in -ir.'],
    ['In the present, -ar and -er verbs differ in the él form. Which is right for comer?', 'come', 'coma', 'comá', 'como', 'Él come: -er verbs use -e.'],
    ["What does 'Bailamos los sábados' mean?", 'We dance on Saturdays', 'They dance on Saturdays', 'I dance on Saturdays', 'We danced on Saturday', '-amos is the nosotros ending.'],
  ];
  const SERB = [
    ['Yo ___ de Nassau.', 'soy', 'estoy', 'tengo', 'es', 'Where you are from uses ser: yo soy.'],
    ['El libro ___ en la mesa.', 'está', 'es', 'tiene', 'son', 'Location uses estar.'],
    ['Hoy yo ___ muy cansado.', 'estoy', 'soy', 'tengo', 'está', 'How you feel right now uses estar.'],
    ['Yo ___ hambre.', 'tengo', 'soy', 'estoy', 'es', 'Hunger uses tener: tengo hambre.'],
    ['Nosotros ___ trece años.', 'tenemos', 'somos', 'estamos', 'son', 'Age uses tener.'],
    ['Mis padres ___ en el trabajo.', 'están', 'son', 'tienen', 'está', 'Location uses estar.'],
    ['Ella ___ frío. Necesita un suéter.', 'tiene', 'es', 'está', 'son', 'Feeling cold is tener frío.'],
    ['Hoy ___ lunes.', 'es', 'está', 'tiene', 'son', 'Days use ser.'],
    ['___ las tres de la tarde.', 'Son', 'Es', 'Están', 'Tienen', 'Time uses ser: son las tres.'],
    ['Nassau ___ en las Bahamas.', 'está', 'es', 'tiene', 'están', 'Where a place is uses estar.'],
    ['Tú ___ mi mejor amigo.', 'eres', 'estás', 'tienes', 'es', 'Who someone is uses ser.'],
    ['Nosotros ___ estudiantes.', 'somos', 'estamos', 'tenemos', 'son', 'Who you are uses ser.'],
    ['¿Dónde ___ el baño?', 'está', 'es', 'tiene', 'están', 'Location uses estar.'],
    ['Mi cumpleaños ___ el cinco de mayo.', 'es', 'está', 'tiene', 'son', 'Dates use ser.'],
    ['Ellos ___ mexicanos.', 'son', 'están', 'tienen', 'es', 'Nationality uses ser.'],
    ['Ellos ___ dos perros.', 'tienen', 'son', 'están', 'tiene', 'Tener means to have.'],
    ['Yo ___ un hermano y una hermana.', 'tengo', 'soy', 'estoy', 'tiene', 'Tener means to have.'],
    ['Ana ___ triste porque su perro está enfermo.', 'está', 'es', 'tiene', 'están', 'Emotions right now use estar.'],
    ['Mi madre ___ médica.', 'es', 'está', 'tiene', 'son', 'Jobs use ser.'],
    ['Bebo agua porque ___ sed.', 'tengo', 'estoy', 'soy', 'es', 'Thirst uses tener: tengo sed.'],
    ['Me voy a la cama porque ___ sueño.', 'tengo', 'estoy', 'soy', 'es', 'Being sleepy is tener sueño.'],
    ['Mi hermano ___ miedo de los perros.', 'tiene', 'es', 'está', 'son', 'Being scared is tener miedo.'],
    ['Ahora mis amigos ___ en la playa.', 'están', 'son', 'tienen', 'está', 'Location uses estar.'],
    ['¿Cuántos años ___ tu abuelo?', 'tiene', 'es', 'está', 'tienen', 'Age uses tener.'],
    ['Las ventanas ___ abiertas.', 'están', 'son', 'tienen', 'está', 'Open or closed uses estar.'],
    ["What does 'Tengo calor' mean?", "I'm hot", "I'm cold", "I'm hungry", "I'm in a hurry", 'Tener calor means to feel hot.'],
    ["What does 'Tengo prisa' mean?", "I'm in a hurry", "I'm hungry", "I'm afraid", "I'm right", 'Tener prisa means to be in a hurry.'],
    ['Tú ___ razón: la respuesta es diez.', 'tienes', 'eres', 'estás', 'tiene', 'Being right is tener razón.'],
    ['Nosotros ___ de Inglaterra.', 'somos', 'estamos', 'tenemos', 'son', 'Where you are from uses ser.'],
  ];
  const SET7 = [['ser', 'de las Bahamas'], ['estar', 'en casa'], ['tener', 'dos perros'], ['estar', 'en el colegio'], ['tener', 'un examen hoy']];

  const IMPB = [
    ['Which word usually goes with the imperfect?', 'siempre', 'ayer', 'anoche', 'de repente', "'Siempre' (always) shows a habit: imperfect."],
    ['Which word usually goes with the preterite?', 'ayer', 'siempre', 'a menudo', 'todos los días', "'Ayer' points to a finished event: preterite."],
    ["'De repente' (suddenly) usually goes with...", 'the preterite', 'the imperfect', 'the future', 'the present', 'A sudden action is one completed event.'],
    ['Which tense describes what someone was like in the past?', 'the imperfect', 'the preterite', 'the future', 'the conditional', 'Descriptions in the past use the imperfect.'],
    ['Which tense tells the time in the past (It was three o\'clock)?', 'the imperfect', 'the preterite', 'the future', 'the present', 'Eran las tres: time in the past is imperfect.'],
    ["'Eran las ocho cuando ___ el profesor.' (arrived)", 'llegó', 'llegaba', 'llega', 'llegará', 'The action that interrupts is preterite.'],
    ["'Cuando era pequeño, ___ en Nassau.' (I used to live)", 'vivía', 'viví', 'vivo', 'viviré', "'Used to' is imperfect."],
    ["'Ayer ___ a la playa con mi familia.' (I went)", 'fui', 'iba', 'voy', 'iré', 'One completed trip yesterday: preterite.'],
    ["'Mientras yo ___ la tele, sonó el teléfono.' (was watching)", 'veía', 'vi', 'veo', 'veré', 'An action in progress that gets interrupted: imperfect.'],
    ["'El año pasado ___ a México.' (we travelled, once)", 'viajamos', 'viajábamos', 'viajaremos', 'viajaríamos', 'One completed trip: preterite.'],
    ["'De niño, mi hermano ___ mucho.' (used to cry)", 'lloraba', 'lloró', 'llora', 'llorará', "'Used to' is imperfect."],
    ["'Anoche ___ una pizza enorme.' (I ate)", 'comí', 'comía', 'como', 'comeré', 'One finished action last night: preterite.'],
    ['Which sentence is about a habit in the past?', 'Jugaba al tenis los sábados.', 'Jugué al tenis el sábado.', 'Juego al tenis hoy.', 'Jugaré al tenis mañana.', 'The imperfect is for repeated past actions.'],
    ['Which sentence is about one finished event?', 'Jugué al tenis el sábado.', 'Jugaba al tenis los sábados.', 'Siempre jugaba al tenis.', 'Antes jugaba mucho al tenis.', 'The preterite is for one completed action.'],
    ["Describing a scene: 'La casa ___ grande y bonita.'", 'era', 'fue', 'es', 'será', 'Descriptions in the past use the imperfect.'],
    ["'Mi abuela ___ ochenta años.' (was, describing her)", 'tenía', 'tuvo', 'tiene', 'tendrá', 'Age in the past uses the imperfect.'],
    ["'Estaba en la ducha cuando ___ mi madre.' (called)", 'llamó', 'llamaba', 'llama', 'llamará', 'The interrupting action is preterite.'],
    ["'Todos los veranos ___ a la playa.' (we used to go)", 'íbamos', 'fuimos', 'vamos', 'iremos', "'Used to' is imperfect: íbamos."],
    ["'Un día, el perro ___ de la casa.' (ran away)", 'se escapó', 'se escapaba', 'se escapa', 'se escapará', 'One event on one day: preterite.'],
    ["'A menudo' (often) usually goes with...", 'the imperfect', 'the preterite', 'the future', 'the conditional', 'Repeated actions use the imperfect.'],
    ["'Una vez' (once) usually goes with...", 'the preterite', 'the imperfect', 'the future', 'the conditional', 'One time is one finished event.'],
    ["What is the imperfect of 'ir' for 'yo'?", 'iba', 'fui', 'voy', 'iré', 'Ir is irregular in the imperfect: iba.'],
    ["What is the imperfect of 'ser' for 'nosotros'?", 'éramos', 'fuimos', 'somos', 'seremos', 'Ser is irregular in the imperfect: éramos.'],
    ['Which verb is irregular in the imperfect?', 'ver', 'comer', 'hablar', 'vivir', 'Only ser, ir and ver are irregular in the imperfect.'],
    ["'Ellos ___ cuando llegué.' (were sleeping)", 'dormían', 'durmieron', 'duermen', 'dormirán', 'An action in progress: imperfect.'],
  ];
  const FUTB = [
    ["What does 'Voy a estudiar' mean?", "I'm going to study", 'I studied', 'I used to study', 'I would study', 'Ir a + infinitive talks about plans.'],
    ["Which means 'We are going to travel'?", 'Vamos a viajar', 'Vamos viajar', 'Vamos a viajamos', 'Van a viajar', 'Ir a + infinitive: vamos a viajar.'],
    ["'Mañana ___ a llover.' (it's going to)", 'va', 'vas', 'van', 'voy', 'It is 3rd person singular: va a llover.'],
    ["What does 'Me gustaría ir a Japón' mean?", 'I would like to go to Japan', 'I liked going to Japan', 'I will go to Japan', 'I like going to Japan', "'Gustaría' is the conditional: would like."],
    ["What is the future 'yo' form of 'tener'?", 'tendré', 'teneré', 'tenré', 'tuve', 'Tener has the irregular future stem tendr-.'],
    ["What does '¿Qué harás el sábado?' mean?", 'What will you do on Saturday?', 'What did you do on Saturday?', 'What do you do on Saturdays?', 'What would you do on Saturday?', "'Harás' is the future of hacer."],
    ["What does 'Podríamos ir al cine' mean?", 'We could go to the cinema', 'We can go to the cinema', 'We went to the cinema', 'We will go to the cinema', "'Podríamos' is the conditional: could."],
    ["What does 'Saldré a las ocho' mean?", 'I will leave at eight', 'I left at eight', 'I would leave at eight', 'I leave at eight', "'Saldré' is the future of salir."],
    ["What does 'Vendrán mañana' mean?", 'They will come tomorrow', 'They came yesterday', 'They would come tomorrow', 'They come every day', "'Vendrán' is the future of venir."],
    ["What is the conditional 'yo' form of 'hacer'?", 'haría', 'hacería', 'haré', 'hice', 'Hacer has the irregular stem har-.'],
    ["What is the future 'nosotros' form of 'decir'?", 'diremos', 'deciremos', 'dijimos', 'diríamos', 'Decir has the irregular stem dir-.'],
    ['Which verb has a regular future stem?', 'hablar', 'tener', 'poder', 'salir', 'Hablar just adds the endings: hablaré.'],
  ];
  const REFLB = [
    ["What does 'Me despierto a las seis' mean?", 'I wake up at six', 'I get dressed at six', 'I go to bed at six', 'I have a shower at six', "'Despertarse' means to wake up."],
    ["What does 'Me acuesto tarde' mean?", 'I go to bed late', 'I get up late', 'I wake up late', 'I arrive late', "'Acostarse' means to go to bed."],
    ["What does 'Me visto' mean?", 'I get dressed', 'I see myself', 'I have a shower', 'I brush my hair', "'Vestirse' means to get dressed."],
    ["What does 'Se ducha' mean?", 'He or she has a shower', 'He or she has a bath', 'He or she gets up', 'He or she washes the car', "'Ducharse' means to have a shower."],
    ["What does 'Nos divertimos' mean?", 'We have fun', 'We get bored', 'We get dressed', 'We go to bed', "'Divertirse' means to have fun."],
    ["'Voy a ___.' (I'm going to get up)", 'levantarme', 'me levantar', 'levantarse', 'levantar me', 'The pronoun can join the end of the infinitive: levantarme.'],
    ["What does 'Me cepillo los dientes' mean?", 'I brush my teeth', 'I brush my hair', 'I wash my hands', 'I clean my room', "'Los dientes' are the teeth."],
    ["What does 'Me lavo las manos' mean?", 'I wash my hands', 'I wash my face', 'I wash the dishes', 'I wash my hair', "'Las manos' are the hands."],
    ["What does 'Se peina' mean?", 'He or she combs their hair', 'He or she brushes their teeth', 'He or she gets dressed', 'He or she has a bath', "'Peinarse' means to comb your hair."],
    ["In 'Me lavo las manos', why 'las manos' and not 'mis manos'?", "The pronoun 'me' already shows whose hands", "'Manos' is masculine", "'Mis' is only for people", "It should be 'mis manos'", 'With reflexive verbs, body parts take el, la, los, las.'],
    ["What does 'Ayer me levanté tarde' mean?", 'Yesterday I got up late', 'Yesterday I went to bed late', "Tomorrow I'll get up late", 'Yesterday I arrived late', "'Me levanté' is the preterite of levantarse."],
    ["What does '¿A qué hora te acuestas?' mean?", 'What time do you go to bed?', 'What time do you get up?', 'What time do you have dinner?', 'What time did you go to bed?', "'Te acuestas' is tú, present."],
    ["What does 'Se durmió en clase' mean?", 'He or she fell asleep in class', 'He or she slept well', 'He or she woke up in class', 'He or she sleeps in class every day', "'Dormirse' means to fall asleep."],
    ["What does 'Me pongo el uniforme' mean?", 'I put on my uniform', 'I take off my uniform', 'I wash my uniform', 'I buy my uniform', "'Ponerse' means to put on clothes."],
    ["What does 'Se quitó los zapatos' mean?", 'He or she took off their shoes', 'He or she put on their shoes', 'He or she cleaned their shoes', 'He or she bought shoes', "'Quitarse' means to take off."],
    ["'Me siento' can mean 'I sit down' (sentarse) or...", "'I feel' (sentirse)", "'I sleep' (dormirse)", "'I sing' (cantar)", "'I know' (saber)", 'Sentarse and sentirse share the form me siento.'],
  ];
  const PRONB = [
    ["'¿Le das el regalo a Juan? Sí, ___ doy.'", 'se lo', 'le lo', 'lo le', 'se la', "Le becomes se before lo: se lo doy."],
    ["'¿Me compras las entradas? Sí, ___ compro.'", 'te las', 'me las', 'se las', 'te los', 'To you: te. Las entradas: las.'],
    ["'¿Les escribes a tus abuelos? Sí, ___ escribo.'", 'les', 'los', 'le', 'las', 'Indirect object, plural: les.'],
    ["What does 'Me duele la cabeza' mean?", 'I have a headache', 'I hit my head', 'My head is big', 'I use my head', "'Doler' works like gustar: my head hurts."],
    ["What does 'Nos falta tiempo' mean?", "We don't have enough time", 'We have lots of time', 'We are late', 'We lost our watch', "'Faltar' means to be missing or lacking."],
    ["What does 'Me interesa la historia' mean?", "I'm interested in history", 'History bores me', 'I study history', 'I hate history', "'Interesar' works like gustar."],
    ["What does 'Mírame' mean?", 'Look at me', 'Look at it', 'I look', 'Look at them', 'The pronoun joins the end of a command: mira + me.'],
    ["'Quiero comprarlo.' What could 'lo' replace?", 'el libro', 'la camisa', 'los zapatos', 'las flores', 'Lo replaces a masculine singular noun.'],
    ["'¿Ves a María? Sí, ___ veo.'", 'la', 'le', 'lo', 'las', 'María is the direct object, feminine singular: la.'],
    ["'¿Conoces a mis primos? Sí, ___ conozco.'", 'los', 'les', 'las', 'lo', 'Mis primos is the direct object, masculine plural: los.'],
    ["In 'A ella le gusta bailar', what does 'le' mean?", 'to her', 'him only', 'them', 'me', "'Le' means to him, to her or to you (usted)."],
    ["What does 'Me gustan las fresas' mean?", 'I like strawberries', 'Strawberries like me', 'I liked strawberries', 'I want strawberries', "Literally: strawberries are pleasing to me."],
    ["What does 'Les encanta el fútbol' mean?", 'They love football', 'They play football', 'He loves football', 'We love football', "'Les' is to them; 'encantar' means to love (a thing)."],
    ["'A mí, mi madre ___ da dinero.' Which pronoun?", 'me', 'le', 'te', 'nos', "A mí goes with me: me da."],
    ["'Necesito el libro. ¿___ tienes?'", 'Lo', 'La', 'Le', 'Los', 'El libro: masculine singular: lo.'],
  ];
  const PORB = [
    ["'This gift is for you.' Este regalo es ___ ti.", 'para', 'por', 'de', 'con', 'Para shows who receives something.'],
    ["'Thanks for the help.' Gracias ___ la ayuda.", 'por', 'para', 'en', 'a', 'Gracias por: thanks for (the reason).'],
    ["'We walked through the park.' Caminamos ___ el parque.", 'por', 'para', 'con', 'sin', 'Por means through.'],
    ["'I study to pass the exam.' Estudio ___ aprobar el examen.", 'para', 'por', 'de', 'con', 'Para + infinitive means in order to.'],
    ["'I paid 20 dollars for the shirt.' Pagué veinte dólares ___ la camisa.", 'por', 'para', 'de', 'en', 'Por is used for exchanges and prices.'],
    ["'The homework is for Friday.' La tarea es ___ el viernes.", 'para', 'por', 'en', 'de', 'Para gives a deadline.'],
    ["'I talk to my cousin on the phone.' Hablo con mi primo ___ teléfono.", 'por', 'para', 'sin', 'de', 'Por teléfono: by phone (means of communication).'],
    ["'I'm leaving for school.' Salgo ___ la escuela.", 'para', 'por', 'con', 'sin', 'Para shows destination.'],
    ["'For me, Spanish is easy.' ___ mí, el español es fácil.", 'Para', 'Por', 'Con', 'Sin', 'Para mí: in my opinion.'],
    ["'I was there for two weeks.' Estuve allí ___ dos semanas.", 'por', 'para', 'con', 'sin', 'Por gives a length of time.'],
    ["'The book was written by Cervantes.' El libro fue escrito ___ Cervantes.", 'por', 'para', 'con', 'sin', 'Por introduces who did the action.'],
    ["'I need the report by Monday.' Necesito el informe ___ el lunes.", 'para', 'por', 'con', 'sin', 'Para gives a deadline.'],
    ["'She studies to be a doctor.' Estudia ___ ser médica.", 'para', 'por', 'con', 'sin', 'Para + infinitive: purpose.'],
    ["'I'll swap my dollars for pesos.' Cambio mis dólares ___ pesos.", 'por', 'para', 'con', 'sin', 'Por is used for exchanges.'],
    ["'I'm going to the park.' Voy ___ parque.", 'al', 'a el', 'del', 'en el', 'A + el contracts to al.'],
    ["'I'm coming from school.' Vengo ___ colegio.", 'del', 'de el', 'al', 'en el', 'De + el contracts to del.'],
    ["'The keys are in the car.' Las llaves están ___ el carro.", 'en', 'a', 'de', 'para', 'En means in.'],
    ["'I'm going without my brother.' Voy ___ mi hermano.", 'sin', 'con', 'por', 'para', 'Sin means without.'],
    ["'She works in the mornings.' Ella trabaja ___ la mañana.", 'por', 'para', 'con', 'sin', 'Por la mañana: in the morning.'],
    ["'We'll arrive at three.' Llegamos ___ las tres.", 'a', 'en', 'por', 'de', 'A las tres: at three.'],
  ];
  const VOC9B = [
    ['Where do you need your passport?', 'en el aeropuerto', 'en la farmacia', 'en el bosque', 'en la biblioteca', "You show your passport at the airport."],
    ['Where do you buy medicine?', 'en la farmacia', 'en la estación', 'en el aeropuerto', 'en la playa', "Medicine is sold at 'la farmacia'."],
    ["What does 'Tengo tos y fiebre' mean?", 'I have a cough and a fever', 'I have a cold and a headache', 'I have a sore throat', 'I feel much better', "'Tos' is cough, 'fiebre' is fever."],
    ["What does 'Hay que reciclar' mean?", 'We must recycle', 'There is recycling', 'I like recycling', 'Nobody recycles', "'Hay que' + infinitive means it is necessary to."],
    ["What does 'Olvidé mi contraseña' mean?", 'I forgot my password', 'I lost my phone', 'I deleted my file', 'I changed my screen', "'Contraseña' is password."],
    ["What does 'El vuelo sale con retraso' mean?", 'The flight is leaving late', 'The flight is leaving early', 'The flight is cancelled', 'The flight is full', "'Con retraso' means delayed."],
    ["What does 'Apaga la luz' mean?", 'Switch off the light', 'Switch on the light', 'Look at the light', 'Change the light', "'Apagar' means to switch off."],
    ["What does 'Se me olvidó el cargador' mean?", 'I forgot the charger', 'I lost the battery', 'The charger is broken', 'I bought a charger', "'Se me olvidó' means I forgot."],
  ];
  const READ = [
    ['Me llamo Lucía y vivo en Cancún. Todos los sábados voy a la playa con mi hermano. Nadamos y luego comemos tacos. What do they do after swimming?', 'They eat tacos', 'They play football', 'They go home', 'They sleep', "'Luego comemos tacos': then we eat tacos."],
    ['Ayer Pablo perdió el autobús porque se despertó tarde. Llegó al colegio a las nueve y media. Su profesora no estaba contenta. Why did Pablo miss the bus?', 'He woke up late', 'The bus came early', 'He was ill', 'He forgot his bag', "'Se despertó tarde': he woke up late."],
    ['En mi barrio hay mucha basura en las calles. Por eso, los sábados un grupo de jóvenes limpia el parque. El mes que viene van a plantar árboles. What will the group do next month?', 'Plant trees', 'Clean the beach', 'Build a park', 'Recycle bottles', "'Van a plantar árboles': they are going to plant trees."],
    ['Querida abuela: Estoy en Madrid con mis padres. Hace mucho frío, pero los museos son fantásticos. Mañana visitaremos el palacio. Un abrazo, Diego. What will Diego do tomorrow?', 'Visit the palace', 'Visit a museum', 'Go home', 'Go skiing', "'Mañana visitaremos el palacio.'"],
    ['Cuando mi padre era niño, no tenía celular. Escribía cartas a sus amigos y jugaba en la calle hasta la noche. What did the father do as a child?', 'He wrote letters to his friends', 'He played video games', 'He phoned his friends', 'He stayed at home every evening', "'Escribía cartas a sus amigos.'"],
    ['Me duele mucho la garganta y tengo fiebre. El médico dice que tengo que descansar y beber mucha agua. No puedo ir al colegio hasta el lunes. What does the doctor say?', 'Rest and drink lots of water', 'Go back to school', 'Go for a long walk', 'Eat less sugar', "'Tengo que descansar y beber mucha agua.'"],
    ['Mi hermana mayor estudia medicina en la universidad. Quiere ser médica para ayudar a los niños. Estudia todos los días, incluso los domingos. Why does she want to be a doctor?', 'To help children', 'To earn lots of money', 'To travel the world', 'Because her father is a doctor', "'Para ayudar a los niños': to help children."],
    ['Para proteger el medio ambiente, en mi casa reciclamos el papel y el plástico. También apagamos las luces al salir de una habitación. Mi madre va al trabajo en bicicleta. How does the mother get to work?', 'By bike', 'By bus', 'By car', 'On foot', "'En bicicleta': by bike."],
    ['El vuelo a Lima salió con dos horas de retraso. Cuando por fin llegamos, el hotel no tenía nuestra reserva. ¡Qué viaje tan horrible! What was the problem at the hotel?', "It didn't have their booking", 'It was closed', 'It was too expensive', 'It was far from the airport', "'No tenía nuestra reserva': it didn't have our booking."],
    ['Carmen prefiere los libros a las películas. Dice que cuando lee, puede imaginar a los personajes. Su libro favorito es una novela de misterio. Why does Carmen prefer books?', 'She can imagine the characters', 'Films are too long', 'Books are cheaper', "She doesn't have a TV", "'Puede imaginar a los personajes.'"],
    ['Mi primo Andrés usa el celular más de seis horas al día. Sus padres dicen que es demasiado. Ahora deja el celular en la cocina a las nueve de la noche. What does Andrés do now at 9 p.m.?', 'He leaves his phone in the kitchen', 'He goes to bed', 'He phones his parents', 'He switches off the TV', "'Deja el celular en la cocina.'"],
    ['En el pueblo de mis abuelos no hay supermercado. Cada mañana mi abuelo va al mercado y compra pan, fruta y verduras. Where does the grandfather buy food?', 'At the market', 'At the supermarket', 'Online', 'In the next town', "'Va al mercado': he goes to the market."],
    ['El año que viene, mi clase hará un intercambio con un colegio de Costa Rica. Viviremos con familias durante dos semanas. Estoy nervioso, pero muy emocionado. How long will the exchange last?', 'Two weeks', 'Two months', 'One week', 'A year', "'Durante dos semanas': for two weeks."],
    ['Javier jugaba al béisbol todos los días cuando era pequeño. Un día se rompió el brazo y tuvo que dejar de jugar. Ahora prefiere nadar. Why did Javier stop playing baseball?', 'He broke his arm', 'He got bored of it', 'He moved house', 'His team stopped playing', "'Se rompió el brazo': he broke his arm."],
    ['Querido Tomás: Gracias por el regalo de cumpleaños. ¡Me encantan los auriculares! Los uso todos los días en el autobús. Un saludo, Elena. What did Tomás give Elena?', 'Headphones', 'A bus pass', 'A music album', 'A phone', "'Auriculares' are headphones."],
    ['Hoy es el cumpleaños de mi madre. Mi padre y yo vamos a preparar una cena sorpresa. Mi hermano compra el pastel después del colegio. Who is buying the cake?', "The writer's brother", "The writer's father", 'The writer', "The writer's mother", "'Mi hermano compra el pastel.'"],
    ['En la selva amazónica viven miles de especies de animales. Pero cada año se cortan muchos árboles, y los animales pierden su hogar. What problem is described?', 'Trees are being cut down', 'There are too many animals', 'It rains too much', 'Tourists feed the animals', "'Se cortan muchos árboles': many trees are cut down."],
    ['Estoy cansadísimo. Esta mañana me levanté a las cinco para entrenar con el equipo de natación. Después tuve un examen de matemáticas. Why did the writer get up at five?', 'To train with the swimming team', 'To study for a maths exam', 'To catch a flight', 'To walk the dog', "'Para entrenar con el equipo de natación.'"],
  ];

  const SUBJ = { id: 'spanish', name: 'Spanish', topics: {
    7: [
      { id: 'es7.basics', name: 'Greetings and basics', gen: bank(BASICS) },
      { id: 'es7.num', name: 'Numbers, dates and time', gen: mix(numGen, numGen, timeGen, seqGen(DAYS, 'day'), seqGen(MONTHS, 'month'), dateGen, bank(NUMB)) },
      { id: 'es7.family', name: 'Family and home', gen: mix(vocab(FAMILY), vocab(FAMILY), bank(FAMB)) },
      { id: 'es7.school', name: 'School and free time', gen: mix(vocab(SCHOOL), vocab(SCHOOL), bank(SCHB)) },
      { id: 'es7.food', name: 'Food and shopping', gen: mix(vocab(FOOD), vocab(FOOD), bank(FOODB)) },
      { id: 'es7.art', name: 'Articles and plurals', gen: mix(artGen, artGen, bank(PLUR)) },
      { id: 'es7.adj', name: 'Adjective agreement', gen: mix(adjGen, adjGen, adj2Gen, bank(ADJB)) },
      { id: 'es7.pres', name: 'Present: regular verbs', gen: mix(conjGen('pres', PRES7, ['', '', 'Todos los días']), conjGen('pres', PRES7, ['']), whoGen('pres', PRES7.map(v => v[0])), bank(PRES7B)) },
      { id: 'es7.ser', name: 'Ser, estar and tener', gen: mix(bank(SERB), bank(SERB), conjGen('pres', SET7, [''])) },
    ],
    9: [
      { id: 'es9.pres', name: 'Present: irregulars', gen: mix(conjGen('pres', PRES9, ['', 'Todos los días', 'Normalmente']), conjGen('pres', PRES9, ['']), yoGen) },
      { id: 'es9.pret', name: 'Preterite', gen: mix(conjGen('pret', PRET, ['Ayer', 'Anoche', 'El sábado pasado', 'La semana pasada']), conjGen('pret', PRET, ['Ayer']), whoGen('pret', PRET.map(v => v[0])), spellGen) },
      { id: 'es9.imp', name: 'Imperfect vs preterite', gen: mix(impGen, impGen, conjGen('imp', [['jugar', 'en el parque'], ['vivir', 'en Nassau'], ['ir', 'a la playa'], ['ver', 'dibujos animados'], ['tener', 'un perro'], ['comer', 'mucho dulce'], ['estar', 'en otro colegio'], ['leer', 'cómics']], ['Antes']), bank(IMPB)) },
      { id: 'es9.fut', name: 'Future and conditional', gen: mix(conjGen('fut', FUTV, ['Mañana', 'El sábado que viene']), conjGen('cond', CONDV, ['Con más tiempo,', 'Con más dinero,']), fcGen, fcGen, bank(FUTB)) },
      { id: 'es9.refl', name: 'Reflexives and routine', gen: mix(conjGen('pres', REFL, ['Todos los días']), conjGen('pret', REFL, ['Ayer']), bank(REFLB)) },
      { id: 'es9.pron', name: 'Gustar and pronouns', gen: mix(gustarGen, gustarGen, doGen, bank(PRONB)) },
      { id: 'es9.por', name: 'Por, para, prepositions', gen: mix(bank(PORB), bank(PORB), posGen) },
      { id: 'es9.vocab', name: 'Vocabulary topics', gen: mix(vocab(HEALTH), vocab(TRAVEL), vocab(ENV), vocab(TECH), bank(VOC9B)) },
      { id: 'es9.read', name: 'Reading', gen: bank(READ) },
    ],
  } };
  if (typeof module !== 'undefined' && module.exports) module.exports = SUBJ;
  else (root.SUBJECTS = root.SUBJECTS || []).push(SUBJ);
})(this);
