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
        "width=1024, viewport-fit=cover"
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

  // LEON_ZOOM_PERFORMANCE_MODE
  // افکت‌های سنگین فقط در زمان زوم موقتاً غیرفعال می‌شوند.
  (() => {
    if (!isMobile()) return;

    try {
      if (localStorage.getItem(STORAGE_KEY) !== "1") return;
    } catch {
      return;
    }

    if (!window.visualViewport) return;

    const style = document.createElement("style");
    style.id = "leon-zoom-performance-style";
    style.textContent = `
      html.leon-zooming *,
      html.leon-zooming *::before,
      html.leon-zooming *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
        filter: none !important;
        -webkit-filter: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        box-shadow: none !important;
        text-shadow: none !important;
      }

      html.leon-zooming,
      html.leon-zooming body,
      html.leon-zooming body * {
        background-attachment: scroll !important;
      }
    `;

    document.head.appendChild(style);

    let zooming = false;
    let scheduled = false;

    const checkZoom = () => {
      scheduled = false;

      const scale = window.visualViewport.scale;
      const nextState = Math.abs(scale - 1) > 0.035;

      if (nextState === zooming) return;

      zooming = nextState;
      document.documentElement.classList.toggle(
        "leon-zooming",
        zooming
      );
    };

    const scheduleCheck = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(checkZoom);
    };

    window.visualViewport.addEventListener(
      "resize",
      scheduleCheck,
      { passive: true }
    );

    window.visualViewport.addEventListener(
      "scroll",
      scheduleCheck,
      { passive: true }
    );

    checkZoom();
  })();

})();

// LEON_INITIAL_ZOOM_FIX_V1
(function () {
    'use strict';

    function fixInitialZoom() {
        try {
            var enabled = localStorage.getItem('leon_desktop_mobile_enabled') === 'true';
            var mobile = Math.min(screen.width || innerWidth, screen.height || innerHeight) <= 900 &&
                (navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches);

            if (!enabled || !mobile) return;

            var meta = document.querySelector('meta[name="viewport"]');

            if (!meta) {
                meta = document.createElement('meta');
                meta.name = 'viewport';
                document.head.appendChild(meta);
            }

            var deviceWidth = screen.width || document.documentElement.clientWidth || innerWidth;
            var scale = Math.min(1, Math.max(0.25, deviceWidth / 1024));

            meta.setAttribute(
                'content',
                'width=1024, initial-scale=' + scale.toFixed(3) + ', viewport-fit=cover'
            );
        } catch (e) {
            console.warn('LEON initial zoom adjustment failed:', e);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fixInitialZoom, { once: true });
    } else {
        fixInitialZoom();
    }
})();
// END LEON_INITIAL_ZOOM_FIX_V1
