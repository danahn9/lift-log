var C="liftlog-v2";
var FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(new Promise(function(resolve){
    var done=false;
    function fromCache(){ caches.match(e.request).then(function(hit){ if(!done){ done=true; resolve(hit||Response.error()); } }); }
    var t=setTimeout(fromCache,2500);
    fetch(e.request,{cache:"no-cache"}).then(function(res){
      clearTimeout(t);
      var cp=res.clone(); caches.open(C).then(function(c){c.put(e.request,cp);});
      if(!done){ done=true; resolve(res); }
    }).catch(function(){ clearTimeout(t); fromCache(); });
  }));
});
