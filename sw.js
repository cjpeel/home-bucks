// Home Bucks service worker: only shows chore reminders. No caching.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  // On a parent's phone, put the child's name (kept only on that phone) in the title.
  const names = d.kid ? caches.open('hb').then(c => c.match('names')).then(r => (r ? r.json() : {})).catch(() => ({})) : Promise.resolve({});
  e.waitUntil(names.then(n => self.registration.showNotification(d.kid && n[d.kid] ? `${n[d.kid]} ticked off a chore` : d.title || 'Home Bucks', {
    body: d.body || '', icon: 'icon-180.png', badge: 'icon-180.png', tag: d.tag || 'chores', renotify: true,
  })));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => (cs.length ? cs[0].focus() : self.clients.openWindow('./'))));
});
