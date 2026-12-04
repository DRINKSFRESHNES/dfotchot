// DF ОТЧОТЬ: ilova o'rnatilishi uchun; ma'lumotlar har doim serverdan olinadi (keshlanmaydi)
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
