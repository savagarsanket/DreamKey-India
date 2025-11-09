self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open('dreamkey-cache-v1').then(function(cache){
      return cache.addAll([
        'index.html','about.html','projects.html','packages.html','contact.html','style.css'
      ]);
    })
  );
});

self.addEventListener('fetch', function(event){
  event.respondWith(
    caches.match(event.request).then(function(response){
      return response || fetch(event.request);
    })
  );
});