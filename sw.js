// Service worker بسيط: يجعل التطبيق قابلاً للتثبيت، ولا يخزّن شيئاً حتى تبقى التحديثات فورية.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request));
});
