const cache = 'moj-kofer-v2';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(cache).then(c => c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('moj-kofer-') && k !== cache).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if(r.ok){const copy = r.clone(); caches.open(cache).then(c => c.put(e.request,copy));}
    return r;
  }).catch(async () => (await caches.match(e.request)) || (e.request.mode === 'navigate' ? await caches.match('./index.html') : Response.error()) || Response.error()));
});
