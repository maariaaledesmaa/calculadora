var CACHE='calc-v6';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
var OPTIONAL=['./icon0-180.png','./icon0-192.png','./icon0-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES).then(function(){return Promise.all(OPTIONAL.map(function(f){return c.add(f).catch(function(){});}));});}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){
    return r||fetch(e.request).then(function(res){
      if(res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);});}return res;
    }).catch(function(){return caches.match('./index.html');});
  }));
});
