// service worker: เก็บเฉพาะ "เปลือก" ของแอป (หน้ากลาง/ไอคอน) ให้เปิดเร็วและแสดงหน้าแจ้งเตือนตอนออฟไลน์
// ข้อมูลเด็กอยู่บน Google Sheet ไม่ถูกเก็บในเครื่อง — ต้องมีอินเทอร์เน็ตเสมอ
var CACHE = 'tyd-shell-v1';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;     // ปล่อย Apps Script/ภายนอกผ่านตามปกติ
  e.respondWith(fetch(e.request).then(function (r) {                          // เครือข่ายก่อน → ได้หน้ากลางเวอร์ชันล่าสุดเสมอ
    var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
  }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('./index.html'); }); }));
});
