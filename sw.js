const version = "2026.12.25.3";
const scope = self.registration.scope;
const cachePrefix = "calorie-calculator-static-";
const cacheName = cachePrefix + version;
const home = new URL("./", scope).href;
const index = new URL("./index.html", scope).href;
const assets = ["tools-menu.css","tools-menu.js","./","style.css","site.webmanifest","apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","calculator.js","app.js","balance.svg","favicon.ico"];
const urls = new Set(assets.map(file => new URL(file, scope).href));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...urls].map(url => new Request(url, { cache: "reload" })));
    const page = await cache.match(home);
    if (!(await page.text()).includes(`name="app-version" content="${version}"`)) {
      throw new Error("App version does not match the deployed page");
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(cachePrefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data === "get-version") {
    event.source?.postMessage({ type: "app-version", version });
  }
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const path = url.origin + url.pathname;
  const isAppPage = request.mode === "navigate" && (path === home || path === index);
  if ([...url.searchParams.keys()].every(key => key === "v")) url.search = "";
  const key = isAppPage ? home : url.href;
  if (!urls.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(key) || fetch(request);
  })());
});
