"use strict";

const CACHE_NAME = "leon-runtime-20261215-105810";

self.addEventListener("install", event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key =>
          key.startsWith("leon-runtime-") &&
          key !== CACHE_NAME
        )
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // فقط فایل‌های همین سایت
  if (url.origin !== self.location.origin) return;

  // اطلاعات API نباید وارد کش عمومی شود
  if (url.pathname.includes("/api/")) return;

  // فایل Service Worker را کش نکن
  if (url.pathname.endsWith("/sw.js")) return;

  event.respondWith((async () => {
    try {
      // اولویت همیشه با نسخه جدید اینترنتی است
      const fresh = await fetch(request, {
        cache: "no-store"
      });

      if (fresh && fresh.ok && fresh.type === "basic") {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, fresh.clone());
      }

      return fresh;
    } catch (error) {
      // در صورت قطع اینترنت از نسخه ذخیره‌شده استفاده کن
      const cached = await caches.match(request);

      if (cached) return cached;

      if (request.mode === "navigate") {
        const base = self.registration.scope;

        const fallback =
          await caches.match(new URL("./", base).href) ||
          await caches.match(new URL("index.html", base).href);

        if (fallback) return fallback;
      }

      return new Response(
        "اتصال اینترنت برقرار نیست.",
        {
          status: 503,
          headers: {
            "Content-Type": "text/plain; charset=utf-8"
          }
        }
      );
    }
  })());
});