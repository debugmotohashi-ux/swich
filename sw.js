const CACHE='switch-nexus-20260728-1';
const CORE=['./','./index.html','./nexus-cloud.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./maskable-512.png','./apple-touch-icon.png','./favicon-32.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.map(function(k){if(k!==CACHE)return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  e.respondWith(
    caches.match(req).then(function(cached){
      var net=fetch(req).then(function(res){
        try{ var copy=res.clone(); caches.open(CACHE).then(function(c){c.put(req,copy);}); }catch(_){}
        return res;
      }).catch(function(){ return cached || caches.match('./index.html'); });
      return cached || net;
    })
  );
});
