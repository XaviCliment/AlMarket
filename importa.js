'use strict';
/* Entrades ràpides: veu, text, PDF i imatges. Tot acaba en una revisió abans d'afegir. */
const MAX_PAG = 12;
const script = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('xarxa')); document.head.append(s); });
let ocr = null, tasca = 0;

async function lectorImatges() {
  if (ocr) return ocr;
  if (!window.Tesseract) await script('lib/tesseract.js');
  const u = f => new URL('lib/' + f, location.href).href;
  ocr = await Tesseract.createWorker(['spa', 'cat'], 1, { workerPath: u('tesseract.worker.js'), corePath: u('tesseract-core.js'), langPath: u('').replace(/\/$/, ''), workerBlobURL: false });
  return ocr;
}
function reduix(font, w, h, max = 2200) {
  const e = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * e); c.height = Math.round(h * e);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(font, 0, 0, c.width, c.height);
  return c;
}
/* El text blanc sobre fons fosc (mode fosc d'Instagram) es llig molt millor invertit. */
function clareja(c) {
  const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height), p = d.data; let s = 0, n = 0;
  for (let i = 0; i < p.length; i += 400) { s += p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; n++; }
  if (s / n < 100) { for (let i = 0; i < p.length; i += 4) { p[i] = 255 - p[i]; p[i + 1] = 255 - p[i + 1]; p[i + 2] = 255 - p[i + 2]; } x.putImageData(d, 0, 0); }
  return c;
}
async function llegImatge(f) {
  const url = URL.createObjectURL(f);
  try {
    const im = new Image(); im.src = url;
    try { await im.decode(); } catch { throw new Error('format'); }
    const w = await lectorImatges();
    return (await w.recognize(clareja(reduix(im, im.naturalWidth, im.naturalHeight)))).data.text;
  } finally { URL.revokeObjectURL(url); }
}
async function llegPdf(f, avisa) {
  const pdf = await import('./lib/pdf.js');
  pdf.GlobalWorkerOptions.workerSrc = new URL('lib/pdf.worker.js', location.href).href;
  const doc = await pdf.getDocument({ data: await f.arrayBuffer(), isEvalSupported: false }).promise;
  try {
    let text = '';
    const total = Math.min(doc.numPages, MAX_PAG);
    for (let n = 1; n <= total; n++) {
      avisa(`Pàgina ${n} de ${total}`);
      const pag = await doc.getPage(n), items = (await pag.getTextContent()).items.filter(i => 'str' in i);
      let t = '', ant = null;
      for (const i of items) {
        if (ant) {
          const h = Math.abs(ant.transform[3]) || 10, dy = Math.abs(i.transform[5] - ant.transform[5]), dx = i.transform[4] - ant.transform[4] - ant.width;
          t += dy > h * .5 || dx > h * 1.5 || dx < -h ? '\n' : dx > h * .15 ? ' ' : '';
        }
        t += i.str;
        if (i.str.trim()) ant = i;
      }
      if (t.replace(/\s/g, '').length < 25) { // Pàgina escanejada: es llig com una foto.
        const v = pag.getViewport({ scale: 2 }), c = document.createElement('canvas');
        c.width = v.width; c.height = v.height;
        await pag.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
        t = (await (await lectorImatges()).recognize(clareja(reduix(c, c.width, c.height)))).data.text;
      }
      text += t + '\n';
    }
    return { text, tallat: doc.numPages > MAX_PAG ? doc.numPages : 0 };
  } finally { doc.destroy(); }
}
async function llegFitxers(fitxers) {
  const jo = ++tasca, f = obri('<h3>Llegint…</h3><p id="iEst" role="status">Pot tardar uns segons. No ix res del mòbil.</p><button class="gran clar" id="iNo">Cancel·la</button>');
  $('iNo').onclick = () => { tasca++; f.close(); };
  const avisa = t => { if (jo === tasca && $('iEst')) $('iEst').textContent = t; };
  let text = '', avis = '';
  try {
    for (const x of fitxers) {
      avisa(x.name);
      if (x.type === 'application/pdf' || /\.pdf$/i.test(x.name)) { const r = await llegPdf(x, avisa); text += r.text + '\n'; if (r.tallat) avis = `El PDF té ${r.tallat} pàgines i n’he llegit les ${MAX_PAG} primeres.`; }
      else if (/^text\//.test(x.type)) text += await x.text() + '\n';
      else text += await llegImatge(x) + '\n';
    }
  } catch (e) {
    console.error(e);
    if (jo !== tasca) return;
    const m = e.name === 'PasswordException' ? 'El PDF té contrasenya. Lleva-li-la i torna a provar.' : e.message === 'format' ? 'No puc obrir este tipus de fitxer. Prova amb un PDF o una captura de pantalla.' : navigator.onLine ? 'No s’ha pogut llegir el fitxer. Prova amb una captura de pantalla.' : 'La primera vegada fa falta connexió per a preparar el lector. Torna-ho a provar amb cobertura.';
    obri(`<h3>No s’ha pogut llegir</h3><p>${m}</p><button class="gran" id="iTorna">Torna</button>`); $('iTorna').onclick = fullAdjunta; return;
  }
  if (jo === tasca) revisa(text, 'doc', avis);
}

function revisa(text, mode, avis = '') {
  const r = detecta(text, mode, E.items);
  if (!r.length) {
    obri(`<h3>No hi he trobat aliments</h3><p>${mode === 'veu' ? 'Prova a dir, per exemple: «dos litres de llet, plàtans i ous».' : 'Comprova que el text es veja bé, o enganxa’l a mà.'}</p>${text.trim() ? `<details><summary>Text llegit</summary><pre>${esc(text.trim().slice(0, 4000))}</pre></details>` : ''}<button class="gran" id="iTorna">Torna-ho a provar</button>`);
    $('iTorna').onclick = () => mode === 'veu' ? fullVeu() : fullAdjunta();
    return;
  }
  const fila = (a, k) => { const i = troba(a.nom, a.cat), det = [a.q > 1 ? '× ' + a.q : '', a.nota, i?.cal ? 'ja està a la compra' : ''].filter(Boolean).join(' · '); return `<li><label class="fila"><input type="checkbox" data-k="${k}" ${a.basic ? '' : 'checked'}><span>${esc(a.nom)}${det ? `<small>${esc(det)}</small>` : ''}</span></label></li>`; };
  const bloc = (t, b) => { const x = r.map((a, k) => a.basic === b ? fila(a, k) : '').join(''); return x && `${t ? `<h4>${t}</h4>` : ''}<ul>${x}</ul>`; };
  const f = obri(`<h3>Revisa abans d’afegir</h3>${avis ? `<p>${esc(avis)}</p>` : ''}<div class="llarg">${bloc('', false)}${bloc('Segurament ja en tens', true)}<details><summary>Text llegit</summary><pre>${esc(text.trim().slice(0, 20000))}</pre></details></div><button class="gran" id="iOk"></button><button class="gran clar" id="iNo">Cancel·la</button>`);
  const caixes = [...f.querySelectorAll('[data-k]')], compta = () => { const n = caixes.filter(c => c.checked).length; $('iOk').textContent = n ? `Afig ${n} a la compra` : 'No n’has triat cap'; $('iOk').disabled = !n; };
  f.onchange = compta; compta();
  $('iNo').onclick = () => f.close();
  $('iOk').onclick = () => {
    const abans = JSON.stringify(E), tria = caixes.filter(c => c.checked).map(c => r[c.dataset.k]);
    for (const a of tria) {
      const i = afig(a.nom, a.cat, false);
      if (a.q) i.q = a.q;
      if (a.nota) i.nota = i.nota && i.nota !== a.nota ? i.nota + ' + ' + a.nota : a.nota;
    }
    f.close(); $('q').value = ''; desa(); pinta(); toast(`${tria.length} ${tria.length === 1 ? 'producte afegit' : 'productes afegits'}`, abans);
  };
}

function fullAdjunta() {
  const f = obri(`<h3>Afig des d’una dieta o recepta</h3>
    <label class="gran tria">Tria un PDF o una foto<input id="iFit" type="file" accept="application/pdf,image/*" multiple></label>
    <label>O enganxa ací el text<textarea id="iText" rows="5" placeholder="200 g de pollastre, 2 carabassetes…"></textarea></label>
    <button class="gran clar" id="iLlig">Busca els aliments</button>
    <p class="ajuda"><strong>D’Instagram:</strong> fes una captura on es vegen els ingredients i tria-la ací. L’enllaç sol no servix, perquè Instagram no deixa llegir-lo.</p>`);
  $('iFit').onchange = e => { if (e.target.files.length) llegFitxers([...e.target.files]); };
  $('iLlig').onclick = () => {
    const t = $('iText').value.trim();
    if (!t) return $('iText').focus();
    if (/^https?:\/\/\S+$/.test(t)) { f.querySelector('.ajuda').innerHTML = '<strong>Això és només un enllaç.</strong> Obri la publicació, fes una captura on es vegen els ingredients i tria-la ací dalt.'; return; }
    revisa(t, 'doc');
  };
}

const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
// A l'iPhone, SpeechRecognition arranca però no rep veu en les apps instal·lades: es dicta amb el teclat.
const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function fullDicta() {
  const f = obri(`<h3>Digues què falta</h3>
    <p id="vEst" role="status">Toca el micròfon del teclat i parla. Quan acabes, toca Fet.</p>
    <textarea id="vText" rows="3" aria-label="El que has dit" placeholder="Dos litres de llet, plàtans i ous"></textarea>
    <button class="gran" id="vOk">Fet</button>
    <details><summary>No veig el micròfon al teclat</summary>A l’iPhone, obri Configuració → General → Teclat i activa el dictat. L’idioma és el del teclat que tingues posat.</details>`);
  f.classList.add('dalt');
  $('vOk').onclick = () => { const t = $('vText').value.trim(); if (!t) { $('vEst').textContent = 'Encara no hi ha res escrit. Toca el micròfon del teclat i parla.'; return $('vText').focus(); } revisa(t, 'veu'); };
  $('vText').focus(); // dins del mateix toc, perquè iOS òbriga el teclat
}
function fullVeu() {
  if (esIOS()) return fullDicta();
  const f = obri(`<h3>Digues què falta</h3>
    <p id="vEst" role="status"></p>
    <label>El que has dit<textarea id="vText" rows="4" placeholder="Dos litres de llet, plàtans i ous"></textarea></label>
    <button class="gran" id="vOk">Fet</button><button class="gran clar" id="vMic"></button>
    <label>Idioma del micròfon<select id="vLang"><option value="ca-ES">Valencià</option><option value="es-ES">Castellà</option></select></label>`);
  let rec = null, escolta = false, base = '', guaita;
  $('vLang').value = E.lang || 'ca-ES';
  const est = t => { if ($('vEst')) $('vEst').textContent = t; };
  const boto = () => { const b = $('vMic'); if (b) { b.textContent = escolta ? 'Para el micròfon' : 'Torna a parlar'; b.hidden = !Rec || !!E.veuKO; } };
  const teclat = () => { est('Toca el requadre i després el micròfon del teclat per a dictar.'); $('vText')?.focus(); };
  const falla = () => { E.veuKO = true; desa(); para(true); teclat(); boto(); };
  function para(mata) { clearTimeout(guaita); escolta = false; const r = rec; rec = null; if (r) { if (mata) { r.onresult = null; r.abort(); } else r.stop(); } boto(); }
  function parla() {
    para(true); base = $('vText').value.trim(); if (base) base += ', ';
    const r = rec = new Rec(); r.lang = $('vLang').value; r.interimResults = true; r.continuous = true;
    r.onresult = e => { clearTimeout(guaita); if ($('vText')) $('vText').value = base + [...e.results].map(x => x[0].transcript.trim()).join(', '); };
    r.onerror = e => {
      if (rec !== r || e.error === 'aborted') return;
      if (e.error === 'no-speech') { para(true); est('No t’he sentit. Torna a provar.'); }
      else if (e.error === 'network') { para(true); teclat(); }
      else falla();
    };
    r.onend = () => { if (rec === r) { rec = null; escolta = false; est('Revisa el text i toca Fet.'); boto(); } };
    try { r.start(); escolta = true; est('T’escolte…'); } catch { return falla(); }
    // En algunes versions d'iOS la veu es queda penjada en les apps instal·lades.
    guaita = setTimeout(() => { if (rec === r) { para(true); est('No m’arriba la veu. També pots tocar el requadre i dictar amb el micròfon del teclat.'); } }, 9000);
    boto();
  }
  $('vMic').onclick = () => escolta ? (para(false), est('Revisa el text i toca Fet.')) : parla();
  $('vLang').onchange = e => { E.lang = e.target.value; desa(); if (escolta) parla(); };
  $('vOk').onclick = () => { const t = $('vText').value.trim(); if (!t) return est('Encara no has dit res.'); para(true); revisa(t, 'veu'); };
  f.fi = () => para(true);
  boto();
  Rec && !E.veuKO ? parla() : teclat();
}
$('mic').onclick = fullVeu;
$('adj').onclick = fullAdjunta;
