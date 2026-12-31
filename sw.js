// Service worker: يخزّن ملفات Firebase الثابتة (نسخة محددة) حتى يفتح البرنامج بسرعة، وكل شي ثاني يمر مباشرة فتبقى التحديثات فورية.
const C = "fb-10.14.1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  if (r.url.startsWith("https://www.gstatic.com/firebasejs/10.14.1/")) {
    e.respondWith(caches.open(C).then(async c => {
      const hit = await c.match(r);
      if (hit) return hit;
      const res = await fetch(r);
      if (res && res.ok) c.put(r, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(fetch(r, r.mode === "navigate" ? { cache: "reload" } : undefined));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => l.length ? l[0].focus() : self.clients.openWindow("./")));
});
