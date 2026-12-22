/* LEON Animation Unblocker
 * Restores decorative CSS/WebP animations without touching unrelated site files.
 * Safe to load more than once. */
(() => {
  'use strict';
  if (window.__LEON_ANIMATION_UNBLOCKER__) return;
  window.__LEON_ANIMATION_UNBLOCKER__ = true;

  const STYLE_ID = 'leon-animation-unblocker-runtime';
  const css = `
    /* Remove common clipping/visibility blockers around animated profile art. */
    .arzda, .member.arzda, .member.arzda .leonfx-stage {
      overflow: visible !important;
    }
    .member.arzda .leonfx-stage { contain: layout !important; }
    .member.arzda .leonfx-loop,
    .leon-mermaid-flyby,
    .leon-mermaid-flyby img,
    #leon-bubble-layer, #leon-bubble-layer span {
      visibility: visible !important;
      animation-play-state: running !important;
    }
    .member.arzda .leonfx-loop {
      display: block !important; opacity: 1 !important;
    }
    .leon-mermaid-flyby { display: block !important; pointer-events: none !important; }
    /* Explicitly restore named animations even when reduced-motion CSS was injected by a theme. */
    @media (prefers-reduced-motion: no-preference) {
      .logo, .clan-logo, .member-avatar, .arzda h2, .arzda .rank,
      .purple-dots i, body::before, body::after, .hero::before,
      .arzda::before, .arzda::after, .member::before {
        animation-play-state: running !important;
        animation-duration: revert !important;
        animation-iteration-count: revert !important;
      }
    }
  `;
  function install() {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    }
    document.querySelectorAll('.member.arzda .leonfx-loop').forEach(img => {
      img.style.setProperty('display', 'block', 'important');
      img.style.setProperty('visibility', 'visible', 'important');
      img.style.setProperty('opacity', '1', 'important');
      img.style.setProperty('animation-play-state', 'running', 'important');
      // Restart only CSS animations on the element; animated WebP keeps its own frame playback.
      img.getAnimations().forEach(a => { try { a.play(); } catch (_) {} });
    });
    document.querySelectorAll('.leon-mermaid-flyby').forEach(el => {
      el.style.setProperty('display', 'block', 'important');
      el.style.setProperty('visibility', 'visible', 'important');
    });
    document.querySelectorAll('.leon-mermaid-flyby img').forEach(img => {
      img.style.setProperty('visibility', 'visible', 'important');
      img.style.setProperty('animation-play-state', 'running', 'important');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
  // Re-apply if another page script toggles animation/visibility classes later.
  const observer = new MutationObserver(() => install());
  const beginObserver = () => {
    if (document.documentElement) observer.observe(document.documentElement, {
      subtree: true, childList: true, attributes: true,
      attributeFilter: ['class', 'hidden']
    });
  };
  beginObserver();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) install();
  });
})();
