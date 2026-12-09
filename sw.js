/* Leadwise — Service Worker: تثبيت الموقع على الشاشة + عمل بدون نت للصفحات الثابتة */
var CACHE = 'leadwise-v2';
var SHELL = ['/', '/app', '/assistant', '/services', '/articles', '/site.js', '/ads.js', '/maps.js', '/assistant.js', '/manifest.webmanifest'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL).catch(function(){}); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return;           /* supabase والـ CDNs بتمر عادي */
  if (u.pathname.indexOf('/rest/') === 0) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(function(){ return caches.match(req).then(function(r){ return r || caches.match('/app'); }); }));
    return;
  }
  /* شبكة أولاً — عشان أي تعديل يوصل فوراً، والكاش بديل لما النت يقطع */
  e.respondWith(fetch(req).then(function(res){
    if (res && res.status === 200) { var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
    return res;
  }).catch(function(){ return caches.match(req); }));
});
