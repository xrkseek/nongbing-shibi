/* 农病实验 · 认病复习 — Service Worker
   - 页面（navigation / .html）：网络优先，离线回退缓存
   - 其他同源 GET（图片等）：缓存优先，命不中再取网络并写入缓存
   页面里的后台预取（new Image()）会把每张图拉一遍，经这里进 Cache Storage；
   之后（哪怕断网）都是本地秒开。 */
const CACHE = 'nbby-v1';
const BASE = new URL('./', self.location.href).href;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    try {
      /* 先把页面本身（BASE / index.html）放进缓存：第一次访问后断网也能开 */
      const c = await caches.open(CACHE);
      await Promise.all([BASE, BASE + 'index.html'].map(u => c.add(u).catch(() => {})));
    } catch (_) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

const isDoc = (req, u) => req.mode === 'navigate' || u.endsWith('/') || u.split('?')[0].endsWith('.html');

async function netFirst(req) {
  try {
    const r = await fetch(req);
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  } catch (e) {
    const hit = (await caches.match(req, { ignoreSearch: true })) || (await caches.match(BASE));
    if (hit) return hit;
    return new Response('离线：此页尚未缓存', { status: 503, headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
  }
}

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
  return r;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (!req.url.startsWith(BASE)) return;
  e.respondWith(isDoc(req, req.url) ? netFirst(req) : cacheFirst(req));
});
