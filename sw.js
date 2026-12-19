const DEFAULT_URL = './';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  if (!event.data) return;

  let payload = {};
  try {
    payload = event.data.json();
  } catch {
    payload = { body: event.data.text() };
  }

  const title = payload.title || 'LDRS TAP';
  const options = {
    body: payload.body || 'New update from your partner',
    tag: payload.tag || 'ldr-push',
    renotify: true,
    vibrate: [200, 100, 200],
    data: {
      url: payload.url || DEFAULT_URL
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || DEFAULT_URL;

  event.waitUntil((async () => {
    const clientList = await clients.matchAll({ type: 'window', includeUncontrolled: true });

    for (const client of clientList) {
      if ('focus' in client) {
        try {
          await client.focus();
          if ('navigate' in client && targetUrl !== DEFAULT_URL) {
            await client.navigate(targetUrl);
          }
          return;
        } catch {
          // Fall through to opening a new window if focus/navigate fails
        }
      }
    }

    if (clients.openWindow) {
      await clients.openWindow(targetUrl);
    }
  })());
});
