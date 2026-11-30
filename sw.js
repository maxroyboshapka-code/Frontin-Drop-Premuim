// Минимальный service worker: ничего не кэширует, игра всегда берётся из сети (нужен для установки как приложение).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
