'use strict';
const CLAU = 'almarket.v1';
const EMOJI = { fruita:'🥬', carn:'🥩', peix:'🐟', xarcu:'🥓', formatge:'🧀', ous:'🥚', iogurt:'🍮', forn:'🥖', esmorzar:'☕', dolc:'🍪', rebost:'🍚', conserves:'🥫', salses:'🫒', aperitiu:'🥜', plats:'🍕', congelat:'🧊', beguda:'💧', alcohol:'🍺', neteja:'🧽', higiene:'🧴', bellesa:'💄', nado:'🍼', mascota:'🐾' };
const EMOJI_SEC = { fruita:'🥬', congelat:'🧊', frescos:'🧀', carn:'🥩', picaeta:'🥜', conserves:'🥫', pasta:'🍝', pa:'🥖', neteja:'🧽' };
const SECCIONS = Object.keys(NOTA); // identificadors; els noms, que es poden canviar, són a E.noms
const nomSec = s => E.noms[s];
const perNom = (a, b) => a.nom.localeCompare(b.nom, 'ca', { numeric: true });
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
  try { const e = JSON.parse(localStorage.getItem(CLAU)); if (Array.isArray(e?.items)) return e.v === 3 ? e : e.v === 2 ? unBlanquet(e) : actualitza(e); } catch {}
  return { v: 3, items: perDefecte(), noms: { ...NOM_SECCIO } };
}
/* La versió 2 posava 2 blanquets per defecte; ara és 1. */
function unBlanquet(e) {
  const b = e.items.find(i => i.nom === 'Blanquet' && i.dq === 2);
  if (b) { if (b.q === 2) b.q = 1; b.dq = 1; }
  return { ...e, v: 3 };
}
/* Dades de la primera versió: posa la llista nova i conserva la compra a mitges, el que s'havia afegit i les quantitats canviades. */
function actualitza(e) {
  const nous = perDefecte(), vella = new Map(NOTA_VELLA.split(',').map(x => x.split('|')).map(([n, q]) => [n, +q || 1]));
  let id = nous.length;
  for (const i of e.items) {
    const nom = NOM_NOU[i.nom] || i.nom, n = busca(nous, nom, i.cat);
    if (n) {
      if (vella.has(i.nom) ? i.dq !== vella.get(i.nom) : i.dq > 1) n.q = n.dq = i.dq;
      if (i.cal) { n.cal = true; n.fet = i.fet; n.q = i.q; if (i.nota) n.nota = i.nota; }
    } else if (i.cal || !vella.has(i.nom)) nous.push({ ...i, id: ++id, sec: SECCIO_DE[i.cat] || 'conserves', fix: i.fix && !vella.has(i.nom) });
  }
  return { ...e, v: 3, items: nous, noms: { ...NOM_SECCIO } };
}
function busca(items, nom, c) {
  const r = items.filter(i => pla(i.nom) === pla(nom));
  return r.find(i => i.cat === c) || r[0];
}
let E = carrega(), vista = E.items.some(i => i.cal) ? 'super' : 'casa', cat = null, sec = null, edita = false, tToast; // sec: la targeta oberta a Preparar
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

const troba = (nom, c) => busca(E.items, nom, c);
const endevina = nom => detecta(nom, 'veu', E.items)[0]?.cat || cercaProductes(nom)[0]?.cat || 'rebost';
// La llista s'agrupa sempre per les seccions de l'usuari. Les categories de Mercadona només ixen a Productes.
function grups(items, buides) {
  const m = new Map(SECCIONS.map(k => [k, []]));
  for (const i of items) (m.get(i.sec) || m.get('conserves')).push(i);
  return [...m].filter(g => g[1].length || buides).map(([k, v]) => [nomSec(k), v.sort(perNom), k]);
}
const pas = i => `<div class="pas"><button data-a="menys" data-id="${i.id}" aria-label="Lleva’n un">−</button><b>${i.q}</b><button data-a="mes" data-id="${i.id}" aria-label="Afig-ne un">+</button></div>`;
const sota = i => { const t = [i.nota, i.fix ? '' : 'només esta compra'].filter(Boolean).join(' · '); return t ? `<small>${esc(t)}</small>` : ''; };
const filaCasa = i => `<li class="${i.cal ? 'si' : ''}"><button class="nom" data-a="${edita ? 'edita' : 'cal'}" data-id="${i.id}" ${edita ? '' : `aria-pressed="${i.cal}"`}>${esc(i.nom)}${sota(i)}</button>${edita ? `<button class="pill" data-a="mou" data-id="${i.id}" aria-label="Mou ${esc(i.nom)} a una altra secció">Mou</button>` : i.cal ? pas(i) : `<button class="mes" data-a="cal" data-id="${i.id}" tabindex="-1" aria-hidden="true"><i>+</i></button>`}</li>`;
const filaSuper = i => `<li class="${i.fet ? 'fet' : ''}"><button class="tic" data-a="fet" data-id="${i.id}" aria-pressed="${i.fet}"><i>✓</i><span>${esc(i.nom)}${i.nota ? `<small>${esc(i.nota)}</small>` : ''}</span></button>${i.q > 1 ? `<span class="q">× ${i.q}</span>` : ''}${i.fet ? '' : `<button class="mes nota${i.nota ? ' te' : ''}" data-a="comenta" data-id="${i.id}" aria-label="${i.nota ? 'Canvia el' : 'Escriu un'} comentari: ${esc(i.nom)}"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/></svg></button>`}<button class="mes nota" data-a="elimina" data-id="${i.id}" aria-label="Elimina ${esc(i.nom)} de la compra"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button></li>`;
function filaProd(p) {
  const i = troba(p.nom), n = `data-nom="${esc(p.nom)}" data-cat="${p.cat}"`;
  return `<li class="${i?.cal ? 'si' : ''}"><button class="nom" data-a="afig" ${n}>${esc(p.nom)}${p.f ? `<small>${esc(p.f)}</small>` : ''}</button>${i?.cal ? pas(i) : `<button class="mes" data-a="afig" ${n} aria-label="Afig ${esc(p.nom)}"><i>+</i></button>`}</li>`;
}
const seccio = ([n, v, k]) => `<section><h2 class="sec"><span>${esc(n)}<small>${v.filter(i => i.cal).length} de ${v.length}</small></span>${edita ? `<button class="pill" data-a="nomena" data-sec="${k}" aria-label="Canvia el nom de ${esc(n)}">Nom</button>` : ''}<button class="pill" data-a="afigSec" data-sec="${k}" aria-label="Afig un aliment a ${esc(n)}">Afig</button></h2>${v.length ? `<ul>${v.map(filaCasa).join('')}</ul>` : '<p class="buida">Encara no hi ha res en esta secció.</p>'}</section>`;
const targeta = ([n, v, k]) => { const c = v.filter(i => i.cal).length; return `<button data-a="obriSec" data-sec="${k}" class="${c ? 'si' : ''}"><span aria-hidden="true">${EMOJI_SEC[k]}</span>${esc(n)}<small>${c ? `${c} per a comprar` : `${v.length} ${v.length === 1 ? 'aliment' : 'aliments'}`}</small></button>`; };
const llista = (t, n, files) => `<section><h2>${esc(t)}<small>${n}</small></h2><ul>${files.join('')}</ul></section>`;

function pinta() {
  const cal = E.items.filter(i => i.cal), fets = cal.filter(i => i.fet), q = $('q').value.trim(), t = pla(q);
  $('compta').hidden = !(cal.length - fets.length); $('compta').textContent = cal.length - fets.length;
  document.querySelectorAll('#nav button').forEach(b => { b.classList.toggle('ara', b.dataset.vista === vista); b.setAttribute('aria-current', b.dataset.vista === vista ? 'page' : 'false'); });
  $('q').hidden = vista === 'super'; document.querySelector('.cerca').hidden = vista === 'super' && cal.length > 0;
  $('q').placeholder = vista === 'casa' ? 'Busca o afig' : 'Busca a Mercadona';
  $('peu').innerHTML = edita ? '<button class="gran" data-a="fiEdita">Fet</button>' : '';
  $('edita').hidden = vista !== 'casa' || edita;
  let h = '';
  if (vista === 'casa') {
    $('titol').textContent = edita ? 'Edita la llista' : 'Què falta?';
    $('sub').textContent = edita ? 'Canvia noms, mou aliments o toca’n un per a editar-lo' : cal.length ? `${cal.length} ${cal.length === 1 ? 'producte' : 'productes'} per a comprar` : sec ? 'Toca el que s’ha acabat a casa' : 'Tria una secció';
    const vis = E.items.filter(i => !t || pla(i.nom).includes(t));
    if (!t && !edita && !sec) h += avisInstal();
    if (!t && sec) h += '<button class="torna" data-a="tancaSec">‹ Totes les seccions</button>';
    const g = grups(vis, !t);
    if (t || edita || sec) h += g.filter(x => t || !sec || x[2] === sec).map(seccio).join('');
    else h += `<div class="cats">${g.map(targeta).join('')}</div>`;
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
  let i = troba(nom, c);
  if (!i) c ||= endevina(nom);
  if (!i) E.items.push(i = { id: Math.max(0, ...E.items.map(x => x.id)) + 1, nom, sec: SECCIO_DE[c], cat: c, q: 1, dq: 1, cal: false, fet: false, fix });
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
  mou(i) { fullMou(i); },
  comenta(i) { fullComenta(i); },
  elimina(i) { const abans = JSON.stringify(E); lleva(i); toast(`${i.nom}: fora de la compra`, abans); },
  nomena(_, d) { fullNom(d.sec); },
  afigSec(_, d) { fullAfig(d.sec); },
  afig(_, d) { const i = troba(d.nom); i?.cal ? lleva(i) : afig(d.nom, d.cat, false); },
  nou() { const i = afig($('q').value.trim(), null, true); $('q').value = ''; pinta(); fullEdita(i); },
  cat(_, d) { cat = d.cat; scrollTo(0, 0); },
  obriSec(_, d) { sec = d.sec; scrollTo(0, 0); },
  tancaSec() { sec = null; scrollTo(0, 0); },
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
function ves(v) { if (v === 'prod' && vista === 'prod') cat = null; if (v === 'casa') sec = null; vista = v; edita = false; $('q').value = ''; scrollTo(0, 0); pinta(); }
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
    <label>Secció<select id="eSec">${op(SECCIONS.map(s => [s, nomSec(s)]), i.sec)}</select></label>
    <label class="fila"><input id="eFix" type="checkbox" ${i.fix ? 'checked' : ''}>Guarda’l a la llista per defecte</label>
    <button class="gran" id="eOk">Guarda</button><button class="gran perill" id="eDel">Esborra de la llista</button>`);
  $('eOk').onclick = () => {
    const q = Math.max(1, parseInt($('eQ').value) || 1);
    if (q !== i.dq) i.q = q;
    Object.assign(i, { nom: $('eNom').value.trim() || i.nom, dq: q, sec: $('eSec').value, fix: $('eFix').checked });
    if (!i.fix && !i.cal) i.cal = true;
    f.close(); desa(); pinta();
  };
  $('eDel').onclick = () => { const abans = JSON.stringify(E); E.items = E.items.filter(x => x !== i); f.close(); desa(); pinta(); toast(`${i.nom}: esborrat`, abans); };
}
// Els fulls on s'escriu van dalt, perquè el teclat no els tape, i agafen el focus dins del mateix toc (si no, iOS no obri el teclat).
function obriDalt(html, camp) { const f = obri(html); f.classList.add('dalt'); $(camp).focus(); return f; }
function enIntro(camp, fes) { $(camp).onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); fes(); } }; }
function fullNom(s) {
  const f = obriDalt(`<h3>Nom de la secció</h3><label>Nom<input id="nNom" maxlength="40" enterkeyhint="done" value="${esc(nomSec(s))}"></label><p class="error" id="nErr" role="alert"></p><button class="gran" id="nOk">Guarda</button>`, 'nNom');
  const guarda = () => {
    const nom = $('nNom').value.trim();
    if (!nom) return $('nErr').textContent = 'Escriu un nom.';
    if (SECCIONS.some(x => x !== s && pla(nomSec(x)) === pla(nom))) return $('nErr').textContent = 'Ja hi ha una secció amb este nom.';
    E.noms[s] = nom; f.close(); desa(); pinta();
  };
  $('nOk').onclick = guarda; enIntro('nNom', guarda);
}
function mou(i, s) {
  const abans = JSON.stringify(E);
  i.sec = s; $('full').close(); desa(); pinta(); toast(`${i.nom}: ara està a ${nomSec(s)}`, abans);
}
function fullMou(i) {
  const f = obri(`<h3>Mou «${esc(i.nom)}»</h3><ul>${SECCIONS.map(s => `<li><button class="nom" data-s="${s}" ${s === i.sec ? 'disabled' : ''}>${esc(nomSec(s))}${s === i.sec ? '<small>Està ací</small>' : ''}</button></li>`).join('')}</ul>`);
  f.querySelectorAll('[data-s]').forEach(b => b.onclick = () => mou(i, b.dataset.s));
}
function fullAfig(s) {
  const f = obriDalt(`<h3>Afig a ${esc(nomSec(s))}</h3><label>Aliment<input id="aNom" maxlength="60" enterkeyhint="done" autocomplete="off"></label><p class="ajuda" id="aEst" role="status"></p><button class="gran" id="aOk">Afig</button><button class="gran clar" id="aMou" hidden></button><button class="gran clar" id="aFi">Tanca</button>`, 'aNom');
  let avisat = '';
  const net = () => { avisat = ''; $('aMou').hidden = true; $('aOk').textContent = 'Afig'; };
  const guarda = () => {
    const nom = $('aNom').value.trim(), iguals = E.items.filter(i => pla(i.nom) === pla(nom)), aci = iguals.find(i => i.sec === s);
    $('aNom').focus();
    if (!nom) return $('aEst').textContent = 'Escriu el nom de l’aliment.';
    if (aci?.fix) return $('aEst').textContent = `«${aci.nom}» ja està en esta secció.`;
    if (iguals.length && !aci && avisat !== nom) {
      const i = iguals[0]; avisat = nom;
      $('aEst').textContent = `«${i.nom}» ja està a ${nomSec(i.sec)}.`;
      $('aOk').textContent = 'Posa’l també ací'; $('aMou').textContent = 'Mou-lo ací'; $('aMou').hidden = false;
      $('aMou').onclick = () => mou(i, s);
      return;
    }
    if (aci) aci.fix = true;
    else E.items.push({ id: Math.max(0, ...E.items.map(x => x.id)) + 1, nom, sec: s, cat: endevina(nom), q: 1, dq: 1, cal: false, fet: false, fix: true });
    $('aNom').value = ''; net(); $('aEst').textContent = `Afegit: ${nom}. Pots escriure’n un altre.`; desa(); pinta();
  };
  $('aNom').oninput = net; $('aOk').onclick = guarda; enIntro('aNom', guarda); $('aFi').onclick = () => f.close();
}
function fullComenta(i) {
  const f = obriDalt(`<h3>${esc(i.nom)}</h3><label>Comentari per a esta compra<textarea id="cText" rows="3" maxlength="300" placeholder="La marca, la grandària, per a quin dia…">${esc(i.nota || '')}</textarea></label><button class="gran" id="cOk">Guarda</button>${i.nota ? '<button class="gran clar" id="cDel">Esborra el comentari</button>' : ''}`, 'cText');
  const posa = t => { if (t) i.nota = t; else delete i.nota; f.close(); desa(); pinta(); };
  $('cOk').onclick = () => posa($('cText').value.trim());
  if (i.nota) $('cDel').onclick = () => posa('');
}
const obriEdita = () => { if (vista !== 'casa') ves('casa'); edita = true; pinta(); };
$('edita').onclick = obriEdita;
$('menu').onclick = () => {
  const f = obri(`<h3>Opcions</h3>
    <button class="gran" id="mEdita">Edita la llista i les seccions</button>
    <button class="gran clar" id="mEnvia">Envia la compra a algú</button>
    <button class="gran clar" id="mBuida">Desmarca-ho tot</button>
    <button class="gran clar" id="mRest">Torna a la llista original</button>`);
  $('mEdita').onclick = () => { f.close(); obriEdita(); };
  $('mBuida').onclick = () => { const a = JSON.stringify(E); E.items.filter(i => i.cal).forEach(lleva); f.close(); desa(); pinta(); toast('Tot desmarcat', a); };
  $('mRest').onclick = () => { const a = JSON.stringify(E); E.items = perDefecte(); E.noms = { ...NOM_SECCIO }; f.close(); desa(); pinta(); toast('Llista original recuperada', a); };
  $('mEnvia').onclick = async () => {
    const cal = E.items.filter(i => i.cal && !i.fet);
    f.close();
    if (!cal.length) return toast('No hi ha res per a comprar');
    const text = grups(cal).map(([n, v]) => n + '\n' + v.map(i => '- ' + i.nom + (i.q > 1 ? ` (${i.q})` : '') + (i.nota ? `, ${i.nota}` : '')).join('\n')).join('\n\n');
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast('Llista copiada'); } }
    catch (e) { if (e.name !== 'AbortError') toast('No s’ha pogut enviar'); }
  };
};

desa();
pinta();
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
