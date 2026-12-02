/* Sahamin PWA service worker · versi 14587e3210 (otomatis dari build_pwa.py) */
const CACHE = 'sahamin-14587e3210';
const PRECACHE = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "assets/fonts/fonts.css",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3pQPwl1FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3pQPwl5FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3pQPwl9FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3pQPwlBFgg.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3pQPwlRFgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3twJwl1FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3twJwl5FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3twJwl9FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3twJwlBFgg.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3twJwlRFgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3vAOwl1FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3vAOwl5FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3vAOwl9FgtIU.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3vAOwlBFgg.woff2",
 "assets/fonts/ibmplexmono--F6qfjptAgt5VM-kVkqdyU8n3vAOwlRFgtIU.woff2",
 "assets/fonts/plusjakartasans-LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2",
 "assets/fonts/plusjakartasans-LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko40yyygA.woff2",
 "assets/fonts/plusjakartasans-LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko50yyygA.woff2",
 "assets/fonts/plusjakartasans-LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko70yyygA.woff2",
 "assets/fonts/plusjakartasans-LDIuaomQNQcsA88c7O9yZ4KMCoOg4Koz4y6qhA.woff2",
 "assets/fonts/plusjakartasans-LDIuaomQNQcsA88c7O9yZ4KMCoOg4Koz4yCqhMva.woff2",
 "assets/fonts/plusjakartasans-LDIuaomQNQcsA88c7O9yZ4KMCoOg4Koz4yGqhMva.woff2",
 "assets/fonts/plusjakartasans-LDIuaomQNQcsA88c7O9yZ4KMCoOg4Koz4yOqhMva.woff2",
 "assets/img/calm.jpg",
 "assets/img/coins.jpg",
 "assets/img/demo/pengumuman-palsu.jpg",
 "assets/img/demo/prospektus-hlm5.jpg",
 "assets/img/demo/tg-vip.jpg",
 "assets/img/demo/tiktok-frame.jpg",
 "assets/img/demo/tiktok-tnkr.jpg",
 "assets/img/demo/wa-andi.jpg",
 "assets/img/idx-building.jpg",
 "assets/img/social-apps.jpg",
 "assets/img/stock-red.jpg",
 "assets/img/stock-screen.jpg",
 "assets/vendor/lucide.min.js",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png"
];
self.addEventListener('install', e => {
  // cache: 'reload' -> selalu ambil dari server, bukan salinan lama di HTTP cache browser
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sahamin-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => r.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
