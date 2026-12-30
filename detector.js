'use strict';
/* Trau aliments i quantitats d'un text. Tot passa dins del mòbil. */
(() => {
  const net = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/·/g, '');
  const NEXE = new Set('de del d la el l les los las els lo al a en para per'.split(' '));
  const TALL = new Set('i y o u e con amb mas mes'.split(' '));
  const NEGA = new Set('sin sense evitar evita evite eviteu excepto excepte menos menys no'.split(' '));
  const NUM = { un: 1, una: 1, uno: 1, dos: 2, dues: 2, tres: 3, quatre: 4, cuatro: 4, cinc: 5, cinco: 5, sis: 6, seis: 6, set: 7, siete: 7, huit: 8, vuit: 8, ocho: 8, nou: 9, nueve: 9, deu: 10, diez: 10, dotze: 12, doce: 12, mig: .5, mitja: .5, medio: .5, media: .5, '½': .5, '¼': .25, '¾': .75 };
  const PES = { g: 'g', gr: 'g', grs: 'g', gramo: 'g', gramos: 'g', gram: 'g', grams: 'g', kg: 'kg', kilo: 'kg', kilos: 'kg', quilo: 'kg', quilos: 'kg', ml: 'ml', cl: 'cl', l: 'l', litro: 'l', litros: 'l', litre: 'l', litres: 'l' };
  const FACT = { g: ['g', 1], kg: ['g', 1000], ml: ['ml', 1], cl: ['ml', 10], l: ['ml', 1000] };
  const UNITAT = new Set('unidad unidades ud uds unitat unitats pieza piezas peca peces paquete paquetes paquet paquets lata latas llanda llandes bote botes pot pots botella botelles botellas bossa bosses bolsa bolsas bric brics brik briks caixa caixes caja cajas manojo manoll malla barra barres barras safata bandeja bandejas'.split(' '));
  const MESURA = new Set('cucharada cucharadas cucharadita cucharaditas cda cdas cdta cdtas cullerada cullerades culleradeta culleradetes taza tazas tassa tasses vaso vasos got gots loncha lonchas tall talls llesca llesques rebanada rebanadas rodaja rodajas rodanxa rodanxes tostada tostadas puñado punado punados grapat grapats pizca pessic chorro raig diente dientes dent dents gra grans rama ramas hoja hojas fulla fulles racion raciones racio racions'.split(' '));
  const FARCIT = new Set('vull volem comprar compra necessite necessitem afig afegix afegir posa pon anade anadir quiero necesito falta falten faltan tambe tambien i y que hem he hay hi ha se s ha acabat acabado eh doncs pues llista lista me em ens nos un una uns unes unos unas algun alguna per favor porfavor porta trau'.split(' '));

  const claus = new Map(), veu = new Map(), forma = new Map();
  const mots = f => net(f).split(/[^a-z0-9]+/).filter(w => w && !NEXE.has(w));
  function registra(w) {
    if (!forma.has(w)) forma.set(w, w);
    if (w.length < 3) return;
    for (const p of [w + 's', w + 'es', w.endsWith('a') && w.slice(0, -1) + 'es', w.endsWith('z') && w.slice(0, -1) + 'ces', /(ga|ca|ja)$/.test(w) && w.slice(0, -2) + { g: 'gues', c: 'ques', j: 'ges' }[w.at(-2)], /[aeio]$/.test(w) && w + 'ns'])
      if (p && !PROPIS.has(p) && (!forma.has(p) || forma.get(p) === p)) forma.set(p, w);
  }
  // Paraules que semblen el plural d'una altra però volen dir una cosa diferent.
  const PROPIS = new Set(['papes', 'alls', 'pasas', 'nous']);
  const taula = [];
  for (const l of ALIMENTS.trim().split('\n')) {
    let [nom, cat, sin] = l.split('|');
    const basic = nom[0] === '*'; if (basic) nom = nom.slice(1);
    for (const f of sin.split(',')) taula.push([mots(f), { nom, cat, basic }]);
  }
  const extra = [];
  for (const s in NOTA) for (const l of NOTA[s].trim().split('\n')) {
    const [nom, , cat, es] = l.split('|');
    extra.push([mots(nom), { nom, cat }], [mots(es), { nom, cat }]);
  }
  for (const [w] of [...taula, ...extra]) w.forEach(x => forma.set(x, x));
  [...new Set([...taula, ...extra].flatMap(([w]) => w))].sort((a, b) => a.length - b.length).forEach(w => { if (forma.get(w) === w) registra(w); });
  const clau = w => w.map(x => forma.get(x) || x).join(' ');
  for (const [w, a] of taula) if (!claus.has(clau(w))) claus.set(clau(w), a);
  for (const [w, a] of extra) if (w.length && !claus.has(clau(w)) && !veu.has(clau(w))) veu.set(clau(w), a);

  veu.set('all', { nom: 'All', cat: 'fruita' });

  function trosseja(text) {
    const t = net(text.replace(/https?:\/\/\S+/g, '\n').replace(/[@#][\p{L}\p{N}_.]+/gu, '\n').replace(/ç/gi, 'c')).replace(/(\d)\s*[\/⁄]\s*(\d)(?!\d)/g, (_, a, b) => +b ? String(a / b) : a);
    const out = [];
    let tall = true, nl = false;
    for (const m of t.matchAll(/(\d+(?:[.,]\d+)?)(?:\s*[-–]\s*(\d+(?:[.,]\d+)?))?|[½¼¾]|[a-z]+|\n|[^\sa-z0-9]/g)) {
      const x = m[0];
      if (x === '\n') { if (nl) tall = '\n'; nl = true; continue; } // línia en blanc: canvi de cel·la o de paràgraf
      if (/^[^a-z0-9½¼¾]/.test(x)) { if (x === '%' || x === 'º' || x === '°') { if (out.length) out.at(-1).mal = true; } else if (!/['’‘]/.test(x)) tall = x; continue; }
      const o = { w: x, tall, nl }; tall = false; nl = false;
      if (m[1]) o.n = parseFloat((m[2] || m[1]).replace(',', '.'));
      else if (x in NUM) o.n = NUM[x];
      out.push(o);
    }
    return out;
  }

  /* mode 'veu': llista dictada, també es guarda el que no es reconeix. mode 'doc': només aliments coneguts. */
  window.detecta = (text, mode = 'doc', propis = []) => {
    const T = trosseja(text), res = new Map(), meus = new Map();
    for (const i of propis) {
      const k = clau(mots(i.nom)), d = claus.get(k);
      // «Tomate» (pa de tomaca) no és la tomaca d'una recepta: si la llista ja té l'aliment de veritat, guanya eixe.
      if (!(d && d.cat !== i.cat && propis.some(p => p.nom === d.nom))) meus.set(k, i);
    }
    const busca = k => (meus.has(k) ? { ...meus.get(k), basic: claus.get(k)?.basic } : claus.get(k)) || (mode === 'veu' ? veu.get(k) : null);
    const troballes = [];
    for (let i = 0; i < T.length; i++) {
      if (T[i].usat || NEXE.has(T[i].w) || (T[i].n !== undefined && T[i].w !== 'nou')) continue;
      let millor = null; const w = [];
      for (let j = i; j < T.length && w.length < 5; j++) {
        if (j > i) {
          const salt = T[j].nl && T[i].nl && !(NEXE.has(T[j].w) || NEXE.has(T[j - 1].w)); // si comença línia és una llista; si no, prosa partida
          if (T[j].tall || salt || (TALL.has(T[j].w) && mode === 'doc')) break;
        }
        if (NEXE.has(T[j].w)) continue;
        w.push(T[j].w);
        const a = busca(clau(w));
        if (a) millor = { a, i, j };
      }
      if (!millor) continue;
      for (let k = millor.i; k <= millor.j; k++) T[k].usat = true;
      troballes.push(millor); i = millor.j;
    }
    const veiA = (a, b) => a >= 0 && b < T.length && !T[b].tall;
    const inici = k => k === 0 || T[k].nl || !!T[k].tall;
    // Llig [número][unitat] que acaba just abans de p.
    function abans(p) {
      let k = p - 1; if (!veiA(k, p)) return null;
      while (k >= 0 && NEXE.has(T[k].w) && !(T[k].w === 'l' && T[k - 1]?.n) && veiA(k - 1, k)) k--;
      let u = null; const pas = [k];
      if (T[k].n === undefined || T[k].usat) {
        const x = T[k].w; if (!(x in PES || UNITAT.has(x) || MESURA.has(x) || /^do(tz|c)ena(s)?$/.test(x)) || !veiA(k - 1, k)) return null;
        u = x; k--; pas.push(k);
      }
      if (k < 0 || T[k].n === undefined || T[k].usat || T[k].mal) return null;
      // Un número sol en una línia (pàgina, numeració) no és la quantitat de la línia següent.
      if (!u && T[k + 1].nl && inici(k)) return null;
      pas.forEach(x => T[x].usat = true);
      return { n: T[k].n, u };
    }
    function despres(p) {
      const k = p + 1;
      if (!T[k] || T[k].n === undefined || T[k].usat || T[k].mal || (T[k].tall && !['(', ':', '-', '–', '['].includes(T[k].tall))) return null;
      const u = T[k + 1]?.w; if (!veiA(k, k + 1) || !(u in PES || UNITAT.has(u))) return null;
      if (T[k].nl && T[k + 2] && !T[k + 2].nl && !T[k + 2].tall) return null;
      T[k].usat = T[k + 1].usat = true;
      return { n: T[k].n, u };
    }
    for (const { a, i, j } of troballes) {
      let p = i - 1; while (p >= 0 && NEXE.has(T[p].w) && !T[p + 1].tall) p--;
      if (p >= 0 && NEGA.has(T[p].w) && !T[p + 1].tall && !T[p + 1].nl) continue;
      const q = abans(i) || despres(j);
      let r = res.get(a.nom);
      if (!r) res.set(a.nom, r = { nom: a.nom, cat: a.cat, basic: !!a.basic, u: 0, g: 0, ml: 0, extra: '' });
      if (q) {
        if (q.u in FACT || q.u in PES) { const [m, f] = FACT[PES[q.u]]; r[m] += q.n * f; }
        else if (/^do/.test(q.u || '') && !MESURA.has(q.u)) r.u += q.n * 12;
        else if (!MESURA.has(q.u) && q.n <= 60) r.u += q.n;
      }
      r.fi = j;
    }
    if (mode === 'veu') {
      const ultim = new Map([...res.values()].map(r => [r.fi, r]));
      let tram = [], n = 0, previ = null;
      const tanca = () => {
        while (tram.length && NEXE.has(tram.at(-1))) tram.pop();
        const s = tram.join(' ');
        if (s.length > 2) {
          if (previ) previ.extra = s;
          else { const nom = s[0].toUpperCase() + s.slice(1); if (!res.has(nom)) res.set(nom, { nom, cat: null, basic: false, u: n, g: 0, ml: 0, extra: '' }); }
        }
        tram = []; n = 0; previ = null;
      };
      const orig = text.normalize('NFC').match(/[\p{L}\p{M}·]+/gu) || [], ori = new Map(orig.map(x => [net(x).replace(/ç/g, 'c'), x.toLowerCase()]));
      T.forEach((t, k) => {
        if (t.tall || t.nl || TALL.has(t.w)) { tanca(); if (TALL.has(t.w)) return; }
        if (t.usat) { tanca(); previ = ultim.get(k) || null; return; }
        if (t.n !== undefined) { tanca(); n = t.n; return; }
        if (!tram.length && (FARCIT.has(t.w) || NEXE.has(t.w) || UNITAT.has(t.w) || MESURA.has(t.w) || t.w in PES)) return;
        tram.push(ori.get(t.w) || t.w);
      });
      tanca();
    }
    return [...res.values()].map(r => ({
      nom: r.nom, cat: r.cat, basic: r.basic && mode === 'doc', q: Math.ceil(r.u) || 0,
      nota: [r.extra, r.g && (r.g >= 1000 ? (r.g / 1000).toLocaleString('es', { maximumFractionDigits: 2 }) + ' kg' : Math.round(r.g) + ' g'), r.ml && (r.ml >= 1000 ? (r.ml / 1000).toLocaleString('es', { maximumFractionDigits: 2 }) + ' l' : Math.round(r.ml) + ' ml')].filter(Boolean).join(' · '),
    }));
  };
})();
