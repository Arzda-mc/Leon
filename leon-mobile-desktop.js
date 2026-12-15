(function () {
  "use strict";

  var KEY = "leon_desktop_mobile_enabled";
  var MOBILE_VIEWPORT = "width=device-width, initial-scale=1.0, viewport-fit=cover";
  var DESKTOP_VIEWPORT = "width=1024, initial-scale=1, viewport-fit=cover";

  var isMobile =
    window.matchMedia("(pointer: coarse)").matches ||
    (navigator.maxTouchPoints || 0) > 0;

  if (!isMobile) return;

  function viewportMeta() {
    var meta = document.querySelector('meta[name="viewport"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "viewport";
      document.head.appendChild(meta);
    }

    return meta;
  }

  function enableDesktop() {
    viewportMeta().setAttribute("content", DESKTOP_VIEWPORT);
  }

  function restoreMobile() {
    viewportMeta().setAttribute("content", MOBILE_VIEWPORT);
  }

  var enabled = false;

  try {
    enabled = sessionStorage.getItem(KEY) === "1";
  } catch (e) {}

  if (enabled) {
    enableDesktop();
    return;
  }

  // خنثی کردن تغییر خودکار قبلی در نسخه موبایل
  restoreMobile();

  function addSwitch() {
    if (!document.body ||
        document.getElementById("leon-desktop-switch")) return;

    var button = document.createElement("button");

    button.id = "leon-desktop-switch";
    button.type = "button";
    button.textContent = "ورود به نسخه دسکتاپ LEON";

    Object.assign(button.style, {
      position: "fixed",
      left: "50%",
      bottom: "28px",
      transform: "translateX(-50%)",
      zIndex: "2147483647",
      padding: "14px 22px",
      border: "1px solid #35dfff",
      borderRadius: "30px",
      background: "#062c49",
      color: "#ffffff",
      fontSize: "15px",
      fontWeight: "bold",
      boxShadow: "0 0 18px #00cfff88",
      cursor: "pointer",
      whiteSpace: "nowrap"
    });

    button.addEventListener("click", function () {
      button.disabled = true;
      button.textContent = "در حال فعال‌سازی...";

      try {
        sessionStorage.setItem(KEY, "1");
      } catch (e) {}

      enableDesktop();

      setTimeout(function () {
        window.location.reload();
      }, 200);
    });

    document.body.appendChild(button);
  }

  document.addEventListener("DOMContentLoaded", function () {
    restoreMobile();
    addSwitch();
  });

  if (document.readyState !== "loading") {
    restoreMobile();
    addSwitch();
  }
})();