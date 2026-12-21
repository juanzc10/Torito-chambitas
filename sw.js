/* Service Worker de Torito Chambitas: cachea el app-shell para que la página
   abra aunque no haya internet. Firebase, gstatic y reCAPTCHA (otros orígenes)
   nunca se cachean: se dejan pasar directo a la red. */
const CACHE = 'tc-shell-v1';
const SHELL = [
  './', 'index.html', 'central.html',
  'manifest.webmanifest', 'central.webmanifest',
  'favicon.ico', 'firebase-config.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Firebase / gstatic / google: sin tocar

  const isImg = /\.(png|svg|ico|jpg|jpeg|webp|gif)$/i.test(url.pathname);
  if (isImg) {
    // Imágenes: cache primero (cambian poco), con respaldo de red.
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        const cp = res.clone();
        caches.open(CACHE).then(c => c.put(req, cp));
        return res;
      }))
    );
  } else {
    // HTML, config y demás: red primero (evita servir versiones viejas),
    // y si no hay internet, lo que haya en caché.
    e.respondWith(
      fetch(req).then(res => {
        const cp = res.clone();
        caches.open(CACHE).then(c => c.put(req, cp));
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
  }
});
