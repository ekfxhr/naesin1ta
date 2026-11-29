/* 앱 설치용 최소 서비스 워커 — 아무것도 저장하지 않아요(늘 인터넷에서 새로 받아 옛 화면에 갇히지 않게).
   인터넷이 끊겼을 때 첫 화면만 안내 문구로 대신해요. 되돌리려면 이 파일과 manifest 연결을 빼면 돼요. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:40px 20px;text-align:center"><h2>인터넷 연결을 확인해 주세요</h2><p>연결되면 다시 열어 주세요.</p></body>', { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});
