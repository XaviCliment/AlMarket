'use strict';
const CLAU = 'almarket.v1';
const EMOJI = { fruita:'🥬', carn:'🥩', peix:'🐟', xarcu:'🥓', formatge:'🧀', ous:'🥚', iogurt:'🍮', forn:'🥖', esmorzar:'☕', dolc:'🍪', rebost:'🍚', conserves:'🥫', salses:'🫒', aperitiu:'🥜', plats:'🍕', congelat:'🧊', beguda:'💧', alcohol:'🍺', neteja:'🧽', higiene:'🧴', bellesa:'💄', nado:'🍼', mascota:'🐾' };
const SECCIONS = Object.keys(NOTA);
const NOMCAT = Object.fromEntries(CATALEG.map(c => [c.id, c.nom]));
const $ = id => document.getElementById(id);
const pla = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/·/g, '');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

function perDefecte() {
  let id = 0;
  return SECCIONS.flatMap(sec => NOTA[sec].trim().split('\n').map(l => {
    const [nom, q, cat] = l.split('|');
    return { id: ++id, nom, sec, cat, q: +q || 1, dq: +q || 1, cal: false, fet: false, fix: true };
  }));
}
function carrega() {
  try { const e = JSON.parse(localStorage.getItem(CLAU)); if (Array.isArray(e?.items)) return e; } catch {}
  return { items: perDefecte(), grup: 'nota' };
}
let E = carrega(), vista = E.items.some(i => i.cal) ? 'super' : 'casa', cat = null, edita = false, tToast;
function desa() {
  try { localStorage.setItem(CLAU, JSON.stringify(E)); } catch { toast('No s’ha pogut guardar: el mòbil no té espai'); }
}

/* Cerca: accepta valencià encara que el catàleg estiga en castellà. */
const DICC = {};
for (const s of SECCIONS) for (const l of NOTA[s].trim().split('\n')) { const p = l.split('|'); DICC[pla(p[0])] = p[3]; }
const INDEX = CATALEG.flatMap(c => c.p.map(([nom, f]) => ({ nom, f, cat: c.id, k: ' ' + pla(nom) })));
function cercaProductes(text) {
  const t = pla(text).trim();
  if (t.length < 2) return [];
  const trad = Object.keys(DICC).filter(k => k === t || (t.length > 3 && k.startsWith(t))).map(k => DICC[k]);
  const res = new Set();
  for (const f of [t, ...trad]) {
    const w = f.split(/\s+/);
    INDEX.filter(p => w.every(x => p.k.includes(' ' + x)))
      .sort((a, b) => b.k.startsWith(' ' + w[0]) - a.k.startsWith(' ' + w[0]) || a.k.length - b.k.length)
      .forEach(p => res.add(p));
  }
  return [...res].slice(0, 80);
}

const troba = nom => E.items.find(i => pla(i.nom) === pla(nom));
function grups(items) {
  const m = new Map((E.grup === 'cat' ? CATALEG.map(c => c.id) : SECCIONS).map(k => [k, []]));
  for (const i of items) m.get(E.grup === 'cat' ? i.cat : i.sec)?.push(i);
  return [...m].filter(g => g[1].length).map(([k, v]) => [E.grup === 'cat' ? NOMCAT[k] : k, v]);
}
const pas = i => `<div class="pas"><button data-a="menys" data-id="${i.id}" aria-label="Lleva’n un">−</button><b>${i.q}</b><button data-a="mes" data-id="${i.id}" aria-label="Afig-ne un">+</button></div>`;
const sota = i => { const t = [i.nota, i.fix ? '' : 'només esta compra'].filter(Boolean).join(' · '); return t ? `<small>${esc(t)}</small>` : ''; };
const filaCasa = i => `<li class="${i.cal ? 'si' : ''}"><button class="nom" data-a="${edita ? 'edita' : 'cal'}" data-id="${i.id}" ${edita ? '' : `aria-pressed="${i.cal}"`}>${esc(i.nom)}${sota(i)}</button>${edita ? `<button class="mes" data-a="edita" data-id="${i.id}" aria-label="Edita ${esc(i.nom)}">✎</button>` : i.cal ? pas(i) : `<button class="mes" data-a="cal" data-id="${i.id}" tabindex="-1" aria-hidden="true"><i>+</i></button>`}</li>`;
const filaSuper = i => `<li class="${i.fet ? 'fet' : ''}"><button class="tic" data-a="fet" data-id="${i.id}" aria-pressed="${i.fet}"><i>✓</i><span>${esc(i.nom)}${i.nota ? `<small>${esc(i.nota)}</small>` : ''}</span></button>${i.q > 1 ? `<span class="q">× ${i.q}</span>` : ''}</li>`;
function filaProd(p) {
  const i = troba(p.nom), n = `data-nom="${esc(p.nom)}" data-cat="${p.cat}"`;
  return `<li class="${i?.cal ? 'si' : ''}"><button class="nom" data-a="afig" ${n}>${esc(p.nom)}${p.f ? `<small>${esc(p.f)}</small>` : ''}</button>${i?.cal ? pas(i) : `<button class="mes" data-a="afig" ${n} aria-label="Afig ${esc(p.nom)}"><i>+</i></button>`}</li>`;
}
const llista = (t, n, files) => `<section><h2>${esc(t)}<small>${n}</small></h2><ul>${files.join('')}</ul></section>`;

function pinta() {
  const cal = E.items.filter(i => i.cal), fets = cal.filter(i => i.fet), q = $('q').value.trim(), t = pla(q);
  $('compta').hidden = !(cal.length - fets.length); $('compta').textContent = cal.length - fets.length;
  document.querySelectorAll('#nav button').forEach(b => { b.classList.toggle('ara', b.dataset.vista === vista); b.setAttribute('aria-current', b.dataset.vista === vista ? 'page' : 'false'); });
  $('q').hidden = vista === 'super'; document.querySelector('.cerca').hidden = vista === 'super' && cal.length > 0;
  $('q').placeholder = vista === 'casa' ? 'Busca o afig un producte' : 'Busca a Mercadona';
  $('peu').innerHTML = '';
  let h = '';
  if (vista === 'casa') {
    $('titol').textContent = edita ? 'Edita la llista' : 'Què falta?';
    $('sub').textContent = edita ? 'Toca un producte per a canviar-lo' : cal.length ? `${cal.length} ${cal.length === 1 ? 'producte' : 'productes'} per a comprar` : 'Toca el que s’ha acabat a casa';
    const vis = E.items.filter(i => !t || pla(i.nom).includes(t));
    if (!t && !edita) h += avisInstal();
    if (edita) h += '<button class="gran" data-a="fiEdita">Fet</button>';
    h += grups(vis).map(([n, v]) => llista(n, `${v.filter(i => i.cal).length} de ${v.length}`, v.map(filaCasa))).join('');
    if (t && !edita) {
      const r = cercaProductes(q).filter(p => !vis.some(i => i.nom === p.nom)).slice(0, 25);
      if (!troba(q)) h += `<button class="gran clar" data-a="nou">Afig «${esc(q)}» a la llista</button>`;
      if (r.length) h += llista('A Mercadona', r.length, r.map(filaProd));
    }
  } else if (vista === 'super') {
    $('titol').textContent = 'A comprar';
    $('sub').textContent = cal.length ? `${fets.length} de ${cal.length} al carro` : 'La llista està buida';
    if (!cal.length) h = '<div class="buit"><strong>Encara no hi ha res per a comprar</strong>Marca a Preparar el que falta a casa.<button class="gran" data-a="veCasa">Prepara la llista</button><button class="gran clar" data-a="tot">Posa-hi tota la llista per defecte</button></div>';
    h += grups(cal.filter(i => !i.fet)).map(([n, v]) => llista(n, v.length, v.map(filaSuper))).join('');
    if (fets.length) { h += llista('Al carro', fets.length, fets.map(filaSuper)); $('peu').innerHTML = '<button class="gran" data-a="acaba">Compra acabada</button>'; }
  } else {
    $('titol').textContent = cat && !t ? NOMCAT[cat] : 'Productes';
    $('sub').textContent = `${INDEX.length.toLocaleString('es')} productes de Mercadona`;
    if (t) {
      const r = cercaProductes(q);
      h = r.length ? llista('Resultats', r.length === 80 ? 'els 80 primers' : r.length, r.map(filaProd)) : `<div class="buit"><strong>Cap resultat per a «${esc(q)}»</strong>Prova amb una altra paraula, o afig-lo a mà.<button class="gran" data-a="nou">Afig «${esc(q)}»</button></div>`;
    } else if (cat) {
      const p = INDEX.filter(x => x.cat === cat);
      h = `<button class="torna" data-a="cats">‹ Totes les categories</button>` + llista(NOMCAT[cat], p.length, p.map(filaProd));
    } else h = '<div class="cats">' + CATALEG.map(c => `<button data-a="cat" data-cat="${c.id}"><span aria-hidden="true">${EMOJI[c.id]}</span>${esc(c.nom)}<small>${c.p.length}</small></button>`).join('') + '</div>';
  }
  $('cos').innerHTML = h;
}
function avisInstal() {
  const instal = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (instal || E.avis) return '';
  return `<div class="avis"><strong>Posa AlMarket a la pantalla d’inici</strong><br>${/iPhone|iPad/.test(navigator.userAgent) ? 'A Safari, toca Compartir i després «Afegir a la pantalla d’inici».' : 'Obri el menú del navegador i tria «Instal·la l’aplicació».'}<button data-a="avis">No ho tornes a mostrar</button></div>`;
}

function toast(text, desfes) {
  clearTimeout(tToast);
  $('toast').innerHTML = `<span>${esc(text)}</span>${desfes ? '<button>Desfés</button>' : ''}`;
  $('toast').hidden = false;
  if (desfes) $('toast').querySelector('button').onclick = () => { E = JSON.parse(desfes); desa(); pinta(); $('toast').hidden = true; };
  tToast = setTimeout(() => $('toast').hidden = true, desfes ? 7000 : 2500);
}
function afig(nom, c, fix) {
  let i = troba(nom);
  if (!i) E.items.push(i = { id: Math.max(0, ...E.items.map(x => x.id)) + 1, nom, sec: SECCIONS[c ? SECCIO_DE[c] : 4], cat: c || 'rebost', q: 1, dq: 1, cal: false, fet: false, fix });
  if (!i.cal) { i.cal = true; i.fet = false; i.q = i.dq; }
  return i;
}
function lleva(i) { i.cal = i.fet = false; i.q = i.dq; delete i.nota; if (!i.fix) E.items = E.items.filter(x => x !== i); }

const A = {
  cal(i) { i.cal ? lleva(i) : (i.cal = true, i.fet = false, i.q = i.dq); },
  mes(i) { i.q++; },
  menys(i) { i.q > 1 ? i.q-- : lleva(i); },
  fet(i) { i.fet = !i.fet; },
  edita(i) { fullEdita(i); },
  afig(_, d) { const i = troba(d.nom); i?.cal ? lleva(i) : afig(d.nom, d.cat, false); },
  nou() { const i = afig($('q').value.trim(), null, true); $('q').value = ''; pinta(); fullEdita(i); },
  cat(_, d) { cat = d.cat; scrollTo(0, 0); },
  cats() { cat = null; scrollTo(0, 0); },
  veCasa() { ves('casa'); },
  tot() { E.items.forEach(i => { if (!i.cal) { i.cal = true; i.fet = false; i.q = i.dq; } }); },
  avis() { E.avis = true; },
  fiEdita() { edita = false; scrollTo(0, 0); },
  acaba() {
    const abans = JSON.stringify(E), queden = E.items.filter(i => i.cal && !i.fet).length;
    E.items.filter(i => i.fet).forEach(lleva); scrollTo(0, 0);
    toast(queden ? `Compra guardada. En queden ${queden} pendents` : 'Compra acabada', abans);
  },
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || b.closest('dialog')) return;
  A[b.dataset.a](E.items.find(i => i.id === +b.dataset.id), b.dataset);
  desa(); pinta();
});
function ves(v) { if (v === 'prod' && vista === 'prod') cat = null; vista = v; edita = false; $('q').value = ''; scrollTo(0, 0); pinta(); }
$('nav').onclick = e => { const b = e.target.closest('button'); if (b) ves(b.dataset.vista); };
$('q').oninput = pinta;
$('q').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };

function obri(html) { const f = $('full'); f.fi?.(); f.fi = f.onchange = null; f.classList.remove('dalt'); f.innerHTML = html; if (!f.open) f.showModal(); f.scrollTop = 0; return f; }
$('full').onclose = () => { const f = $('full'); if (!f.open) { f.fi?.(); f.fi = null; } };
$('full').onclick = e => { if (e.target === $('full')) $('full').close(); };
function fullEdita(i) {
  const op = (v, s) => v.map(([k, n]) => `<option value="${esc(k)}" ${k === s ? 'selected' : ''}>${esc(n)}</option>`).join('');
  const f = obri(`<h3>Edita el producte</h3>
    <label>Nom<input id="eNom" value="${esc(i.nom)}"></label>
    <label>Quantitat habitual<input id="eQ" type="number" inputmode="numeric" min="1" value="${i.dq}"></label>
    <label>Secció de la nota<select id="eSec">${op(SECCIONS.map(s => [s, s]), i.sec)}</select></label>
    <label>Categoria de Mercadona<select id="eCat">${op(CATALEG.map(c => [c.id, c.nom]), i.cat)}</select></label>
    <label class="fila"><input id="eFix" type="checkbox" ${i.fix ? 'checked' : ''}>Guarda’l a la llista per defecte</label>
    <button class="gran" id="eOk">Guarda</button><button class="gran perill" id="eDel">Esborra de la llista</button>`);
  $('eOk').onclick = () => {
    const q = Math.max(1, parseInt($('eQ').value) || 1);
    if (q !== i.dq) i.q = q;
    Object.assign(i, { nom: $('eNom').value.trim() || i.nom, dq: q, sec: $('eSec').value, cat: $('eCat').value, fix: $('eFix').checked });
    if (!i.fix && !i.cal) i.cal = true;
    f.close(); desa(); pinta();
  };
  $('eDel').onclick = () => { const abans = JSON.stringify(E); E.items = E.items.filter(x => x !== i); f.close(); desa(); pinta(); toast(`${i.nom}: esborrat`, abans); };
}
$('menu').onclick = () => {
  const f = obri(`<h3>Opcions</h3>
    <label>Agrupa la llista per<select id="mGrup"><option value="nota">Les seccions de la meua nota</option><option value="cat">Les categories de Mercadona</option></select></label>
    <button class="gran" id="mEdita">Edita la llista per defecte</button>
    <button class="gran clar" id="mEnvia">Envia la compra a algú</button>
    <button class="gran clar" id="mBuida">Desmarca-ho tot</button>
    <button class="gran clar" id="mRest">Torna a la llista original</button>`);
  $('mGrup').value = E.grup;
  $('mGrup').onchange = e => { E.grup = e.target.value; desa(); pinta(); };
  $('mEdita').onclick = () => { f.close(); ves('casa'); edita = true; pinta(); };
  $('mBuida').onclick = () => { const a = JSON.stringify(E); E.items.filter(i => i.cal).forEach(lleva); f.close(); desa(); pinta(); toast('Tot desmarcat', a); };
  $('mRest').onclick = () => { const a = JSON.stringify(E); E.items = perDefecte(); f.close(); desa(); pinta(); toast('Llista original recuperada', a); };
  $('mEnvia').onclick = async () => {
    const cal = E.items.filter(i => i.cal && !i.fet);
    f.close();
    if (!cal.length) return toast('No hi ha res per a comprar');
    const text = grups(cal).map(([n, v]) => n + '\n' + v.map(i => '- ' + i.nom + (i.q > 1 ? ` (${i.q})` : '') + (i.nota ? `, ${i.nota}` : '')).join('\n')).join('\n\n');
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast('Llista copiada'); } }
    catch (e) { if (e.name !== 'AbortError') toast('No s’ha pogut enviar'); }
  };
};

pinta();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
