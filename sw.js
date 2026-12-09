const CACHE_NAME = 'listening-pro-shell-v4';
const APP_SHELL = ['./','./index.html','./app.js','./app.css','./manifest.webmanifest','./assets/icons/icon.svg','./assets/icons/apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async path => { try { await cache.add(new Request(path,{cache:'reload'})); } catch (_) {} }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => (k.startsWith('listening-pro-shell-') || k === 'listening-pro-v1') && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (request.mode === 'navigate') {
      try { const response = await fetch(request); if (response && response.ok) await cache.put('./index.html',response.clone()); return response; }
      catch (_) { return (await cache.match('./index.html')) || Response.error(); }
    }
    const cached = await cache.match(request);
    if (cached) return cached;
    try { const response = await fetch(request); if (response && response.ok) await cache.put(request,response.clone()); return response; }
    catch (_) { return Response.error(); }
  })());
});
