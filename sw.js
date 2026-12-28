// Puja la versió cada vegada que canvies algun fitxer: així el mòbil s'actualitza.
const V = 'almarket-2';
const FITXERS = ['./', 'index.html', 'estil.css', 'app.js', 'aliments.js', 'detector.js', 'importa.js', 'llista.js', 'cataleg.js', 'manifest.webmanifest', 'icones/icona-180.png', 'icones/icona-192.png', 'icones/icona-512.png'];
// Els lectors de PDF i d'imatges (9 MB) es guarden la primera vegada que s'usen. Canvia LIB si els actualitzes.
const LIB = 'almarket-lib-1';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FITXERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('almarket-') && x !== V && x !== LIB).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(x => { if (x.ok && e.request.url.startsWith(self.registration.scope + 'lib/')) { const c = x.clone(); e.waitUntil(caches.open(LIB).then(k => k.put(e.request, c))); } return x; }))); });
