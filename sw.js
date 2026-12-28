/* BD App Store Firebase Cloud Messaging Service Worker
 * Keep this file at the same hosting path as index.html.
 */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBPdpyMW6j04oNk2ZMooZxpq9RsLxM8MII",
  authDomain: "bd-app-stor.firebaseapp.com",
  projectId: "bd-app-stor",
  storageBucket: "bd-app-stor.firebasestorage.app",
  messagingSenderId: "936283112657",
  appId: "1:936283112657:web:b05ba289e86121eb17b1f0",
  measurementId: "G-RFY67QK6R7"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || payload?.data?.title || 'BD App Store';
  const options = {
    body: payload?.notification?.body || payload?.data?.body || 'স্টোরে নতুন আপডেট এসেছে।',
    icon: payload?.notification?.icon || 'https://bd-app-store.github.io/.com/192.png',
    badge: 'https://bd-app-store.github.io/.com/192.png',
    data: { link: payload?.data?.link || 'https://bd-app-store.github.io/' },
    tag: payload?.data?.tag || 'bd-app-store-update',
    renotify: true
  };
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = event.notification?.data?.link || 'https://bd-app-store.github.io/';
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client) await client.navigate(target);
        return;
      }
    }
    if (clients.openWindow) await clients.openWindow(target);
  })());
});
