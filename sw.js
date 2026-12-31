const F=["./","index.html","manifest.json","icon.png"];
oninstall=e=>e.waitUntil(caches.open("j1").then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
