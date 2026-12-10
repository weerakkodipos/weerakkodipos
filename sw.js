/* Kill-switch: removes the old offline cache and then removes itself. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var ks = await caches.keys();
    for (var i = 0; i < ks.length; i++) await caches.delete(ks[i]);
    await self.registration.unregister();
    var cl = await self.clients.matchAll({ type: 'window' });
    cl.forEach(function (c) { c.navigate(c.url); });
  })());
});
