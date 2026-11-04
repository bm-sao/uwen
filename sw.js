/* ตัวช่วยให้ Chrome ติดตั้งเป็นแอป (ไอคอนไม่มีโลโก้ Chrome) · ไม่เก็บข้อมูลใด ๆ */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><body style="font-family:sans-serif;text-align:center;padding:40px">ไม่มีการเชื่อมต่ออินเทอร์เน็ต กรุณาลองใหม่</body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))); });
