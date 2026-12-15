(() => {
  "use strict";

  const STORAGE_KEY = "leon_desktop_mobile_enabled";
  const viewport = document.querySelector('meta[name="viewport"]');

  const isMobile = () => {
    try {
      const minSide = Math.min(
        screen.width || innerWidth,
        screen.height || innerHeight
      );

      const touch =
        matchMedia("(pointer: coarse)").matches ||
        (navigator.maxTouchPoints || 0) > 0;

      return minSide <= 900 && touch;
    } catch {
      return false;
    }
  };

  const enableDesktopViewport = () => {
    if (viewport) {
      viewport.setAttribute(
        "content",
        "width=1024, initial-scale=1, viewport-fit=cover"
      );
    }
  };

  // انتقال انتخاب قدیمی به ذخیره‌سازی دائمی
  try {
    if (
      sessionStorage.getItem("leon_desktop_mobile_enabled") === "1"
    ) {
      localStorage.setItem(STORAGE_KEY, "1");
    }
  } catch {}

  // فعال‌سازی خودکار در بازدیدهای بعدی
  if (isMobile()) {
    let enabled = false;

    try {
      enabled = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {}

    if (enabled) {
      enableDesktopViewport();
    } else {
      // اولین کلیک واقعی روی هر قسمت سایت
      document.addEventListener("click", function firstSiteClick(event) {
        if (!event.isTrusted) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        try {
          localStorage.setItem(STORAGE_KEY, "1");
        } catch {
          console.warn("LEON: ذخیره تنظیمات دسکتاپ ناموفق بود.");
        }

        enableDesktopViewport();
        location.reload();
      }, true);
    }
  }

  // بررسی نسخه جدید سایت در هر ورود
  const updateServiceWorker = async () => {
    if (!("serviceWorker" in navigator)) return;

    if (!/^https?:$/.test(location.protocol)) return;

    try {
      const registration = await navigator.serviceWorker.register(
        "./sw.js",
        {
          scope: "./",
          updateViaCache: "none"
        }
      );

      await registration.update();
    } catch (error) {
      console.warn("LEON update check:", error);
    }
  };

  window.addEventListener("load", updateServiceWorker, { once: true });

  // بررسی دوباره هنگام بازگشت به صفحه
  window.addEventListener("pageshow", () => {
    if (document.visibilityState === "visible") {
      updateServiceWorker();
    }
  });
})();