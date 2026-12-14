/* Grammar & Spelling Quest has moved to /family/grammar-quest/.
   This worker exists only to replace the old one: it clears the old caches,
   removes itself, and then reloads any open tab so the move takes effect.
   It never intercepts a request. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((function () {
    return caches.keys()
      .then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
      .catch(function () {})
      .then(function () { return self.registration.unregister(); })
      .catch(function () {})
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (cs) { cs.forEach(function (c) { try { c.navigate(c.url); } catch (e) {} }); })
      .catch(function () {});
  })());
});
