importScripts('offline-videos-sw.js');   // plays the downloaded videos
// Keeps the whole app on the phone so it opens without internet.
// "node check.mjs --stamp" writes the letters after "chemistry-" from the contents of the files: that is how phones learn there is something new.
const NAME='chemistry-d6608f24a4';
const FILES=['./','index.html','app.css','core.js','fig.js','content-foundations.js','content-equilibrium.js','content-acids.js','content-oxygen.js','cards.js','exam.js','offline-videos.js','app.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));skipWaiting()});
// Other apps can share this web address, so only this app's old copies are deleted.
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('chemistry-')&&k!==NAME).map(k=>caches.delete(k)))).then(()=>clients.claim())));
// Videos (v/) go straight to the network: phones ask for them in parts.
addEventListener('fetch',e=>{if(e.request.method==='GET'&&!e.request.url.includes('/v/'))e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
