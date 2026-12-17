// Service worker minimal : nécessaire pour que le navigateur propose l'installation.
// Pas de cache applicatif : chaque requête est revalidée auprès du serveur (cache:'no-cache'),
// donc une mise à jour est visible dès l'actualisation. Les cartes sont dans localStorage/IndexedDB, non touchées.
self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) { event.respondWith(fetch(event.request, { cache: 'no-cache' })); });
