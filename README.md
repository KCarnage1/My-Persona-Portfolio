<h1 align="center">Persona Portfolio</h1>

<p align="center"><b>A portfolio you can switch between Persona 5, Persona 5 Royal and Persona 3 Reload.</b></p>

<p align="center">
  <a href="https://kcarnage1.github.io/My-Persona-Portfolio/"><img src="https://img.shields.io/badge/live-GitHub%20Pages-e60012?style=flat-square" alt="Open the live site"></a>
  <img src="https://img.shields.io/badge/framework-none-2ea44f?style=flat-square" alt="No framework">
  <img src="https://img.shields.io/badge/build%20step-none-2ea44f?style=flat-square" alt="No build step">
</p>

<p align="center">
  <img src="assets/projects/portfolio-1.jpg" alt="The portfolio home screen with its menu, calendar and slashed red-and-black background" width="860">
</p>


A Persona 5, Persona 5 Royal and Persona 3 Reload-styled (switchable) portfolio in plain HTML, CSS and JavaScript. No framework and no build step: open `index.html`, or host the folder on GitHub Pages as-is.

## What is in it

- Home, Projects, Skills, About and Contact screens with wipe transitions between them and a quick-jump search.
- Three looks (Persona 5, Persona 5 Royal, Persona 3 Reload), each with its own colours, lettering and animated background for every screen.
- A music playlist with a player, volume, seeking and an equalizer. Each look plays its own song (Beneath the Mask for Persona 5, Last Surprise for Royal, Color Your Night for Reload), plus sound effects and a sprite cursor with a trail.
- On wide-gamut screens (Mac displays, OLED) the accents switch to Display P3 colours, the wallpaper is drawn in a P3 canvas at higher resolution, true black is used for the darkest parts, and the dark gradients are dithered so they do not show banding.
- Project case studies, deep links to any project (`#projects/nebula`), a Copy link button, an online CV page, an installable app manifest and offline support.
- Game controller support (d-pad or stick, A, B, LB and RB).
- The animated wallpaper is drawn in a Web Worker on an OffscreenCanvas, so it stays off the page's main thread (it falls back to the main thread when workers are unavailable, for example when index.html is opened straight from disk).
- Respects reduced-motion settings, works by keyboard and on a phone, and the animation runs by elapsed time so it feels the same on 60 Hz and 120 Hz+ screens.

## Run it

```bash
python3 -m http.server 8000    # then open http://localhost:8000
```

Any static file server works. Music seeking needs one that supports range requests, which GitHub Pages does.

## Editing content

Everything you'd normally change lives in `js/model.js`:

- **projects**: the project cards. Copy a block to add one. `cat` picks the filter (`web`, `game`, `mod`, `tool`; `small` makes a "Smaller builds" group), `links` are the buttons, `highlights` fill the Details window, `color` tints the card (add `ink: "#fff"` if the colour is dark), and `img` (optional) swaps the drawn cover for a screenshot such as `assets/projects/my-app.jpg`. `shots` lists screenshots for the gallery.
- **skills**: three groups of six skills each (one hexagon per group). `v` is your own 0-100 rating, `short` is the chart label, `uses` lists project ids so each skill links to where you used it.
- **about**: chapters of paragraphs; `**bold**` becomes a highlight.
- Public repos that aren't featured appear automatically under "More on GitHub".

## Controls

`↑ ↓` + `Enter` on the menu · `1-4` jump to a section · `Q / E` (or `← →`) switch sections · `/` or `Ctrl + K` quick jump · `Esc` back · `P` play or pause the music · `[` `]` previous or next song · `M` sound effects · `T` switch look (Persona 5 → Persona 5 Royal → Persona 3 Reload, remembered) · `B` pause the background · `?` help

## Running and testing it

```bash
python3 -m http.server 8000        # or: npm run serve (a tiny server with Range support, port 8124)
npm install && npx playwright install chromium
npm test                           # smoke test + accessibility scan (axe-core), the same as CI
npm run test:perf                  # frame times and main-thread load with the CPU slowed 4x
node tests/browsers.js             # Firefox and WebKit journey, if installed
```

The tests open every screen in all three looks on desktop and mobile, check every project and skill link, look and song switching, deep links, Copy link, offline mode, the game controller (mocked) and that the page only talks to itself. The accessibility scan covers sRGB and Display P3. GitHub Actions runs `npm test` on every push (`.github/workflows/site-checks.yml`).

**Press `F`** (or add `?perf` to the address) for a small readout of page frames per second, the slowest recent frame and what the wallpaper is doing.

**Cache busting:** every CSS and script URL in `index.html` carries a `?v=` tag. Change it on every release; the service worker (`sw.js`) uses the same tag to name its cache and drops old ones.

**Measured with Lighthouse** (local server, Chromium, simulated mobile throttling): accessibility 100, best practices 100, SEO 100, performance about 80 on mobile (largest paint about 4.7 s under the slow-phone simulation) and 99 on desktop. Layout shift is near 0. Chromium and Firefox are tested; WebKit/Safari is not tested here.

## Credits

Animation uses [GSAP](https://gsap.com) and ScrollTrigger, bundled in `js/vendor/` under GreenSock's standard no-charge license.
