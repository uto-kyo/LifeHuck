const CACHE_NAME = 'lifehack-tool-v2';
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './main.js',
  './manifest.webmanifest',
  './features/dinner_roulette.html',
  './features/minigame.html',
  './features/timetable_tool.html',
  './features/calendar.html',
  './features/settings.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((response) => {
        const copied = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copied)).catch(() => {});
        return response;
      }).catch(() => cached);
    })
  );
});

self.addEventListener('push', (event) => {
  let payload = {
    title: 'リマインダー通知',
    body: '新しい通知があります。',
    url: './index.html'
  };
  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch (e) {}

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: payload.icon,
      badge: payload.badge,
      data: { url: payload.url || './index.html' },
      tag: payload.tag || 'lifehack-reminder',
      renotify: true
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || './index.html';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({ type: 'OPEN_FROM_NOTIFICATION', url: targetUrl });
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SHOW_NOTIFICATION') {
    const { title, options } = event.data;
    event.waitUntil(self.registration.showNotification(title, options || {}));
  }
});
