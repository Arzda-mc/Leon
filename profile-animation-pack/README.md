# LEON Profile Animation Pack

A standalone, opt-in set of lightweight profile-card effects. The pack uses animated SVG and CSS rather than claiming to include unavailable WebP/GIF or sprite-sheet source files.

## Files
- `animation/leon-anime-loop.svg`: scalable animated emblem.
- `css/leon-profile-fx.css`: halo, orbit, butterfly, feather, and spark effects.
- `js/leon-profile-fx.js`: optional off-screen visibility helper.
- `svg/`: decorative butterfly and feather assets.
- `preview/index.html`: independent local preview.

## Preview
Open `preview/index.html` in a browser.

## Optional integration
Copy this folder into your site's assets directory, then include the stylesheet and (optionally) the script. Add `.leonfx-card` to the profile card and place `.leonfx-stage` inside a positioned wrapper. Keep the existing avatar and card content above the decorative layer with an appropriate `z-index`. Avoid clipping the effect with `overflow: hidden` on its ancestors.

This pack is not installed on the live LEON website. Integrate only after reviewing the current profile markup and testing on mobile and reduced-motion settings.
