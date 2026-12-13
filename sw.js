/* CityFix service worker: қосымшаның қабығын кэштейді, сонда ол офлайн да ашылады.
   Карта тайлдары мен Firebase сұраныстары кэштелмейді. */
const CACHE = 'cityfix-v5';

// Хабарламаны басқанда қосымшаны ашып, сол өтінішті көрсетеді
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (!c.url.includes('/staff/') && (c.url.includes('index.html') || c.url.endsWith('/'))) { c.postMessage({ open: id }); return c.focus(); } }
    return self.clients.openWindow('./index.html' + (id ? '#r=' + id : ''));
  }));
});
const SHELL = ['./', './index.html', './staff/', './staff/index.html', './staff/staff.css', './style.css', './core.js', './resident.js', './dashboard.js', './config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Алдымен желі, болмаса кэш: жаңартулар бірден көрінеді, офлайнда да ашылады
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match(url.pathname.includes('/staff/') ? './staff/index.html' : './index.html')))
  );
});
