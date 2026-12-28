# Neural Cloud Enterprise — website

A static site with no build step. To view it, upload the whole `site/` folder to any web host (Netlify, Vercel, cPanel, GitHub Pages, etc.) or run a local server in the folder, e.g. `python -m http.server 8765`, then open http://localhost:8765. Opening `index.html` straight from disk also works, but videos play more reliably from a server.

## Before going live: edit `js/data.js`

| Setting | What to put there |
|---|---|
| `email` | Your real inbox (currently `hello@neuralcloudonline.com`) |
| `whatsapp` | WhatsApp number, digits only. Set to `260768839816` (+260 76 883 9816). |
| `socials` | Full profile URLs for LinkedIn, Facebook, Instagram, X, TikTok, YouTube and a WhatsApp Channel. **Empty ones are hidden**, so no dead links. WhatsApp always shows. |
| `funnels` | External funnels: booking pages, landing pages, lead magnets. Each `{ label, d, url, icon }` appears in the contact section and footer. Empty list = hidden. |
| `formEndpoint` | Optional. A Formspree / Getform / own-API URL. When set, every form POSTs JSON to it. When empty, visitors send their details through WhatsApp or email instead. |

All copy also lives in `js/data.js`: platforms (16, of which the 9 flagships sit on the scroll dial; the rest have `dial: false`), BPO & digital services (`NCE_SERVICES`), industry SaaS (`NCE_SAAS`), mission and pillars (`NCE_ABOUT`), districts, industries (12), FAQ, engagement models and chatbot answers.

When you change CSS or JS, bump the `?v=` number on the asset links in `index.html` so visitors' browsers fetch the new files.

## Performance notes (v2)

- Smooth scrolling via Lenis (loaded from jsDelivr). If the CDN is unreachable the site falls back to normal scrolling.
- Canvas globes and spheres draw their dots in batches (a few fills per frame instead of thousands), skip anything off-canvas, stop entirely when off-screen, and decorative ones run at 30 fps.
- No `backdrop-filter` or animated `filter` over moving content; the platform dial pre-builds its nine panels and cross-fades them.

## What's on the page (top to bottom)

- **Loader**: a spinning dotted globe with a percentage counter.
- **Header**: transparent, turning to glass on scroll. Platforms mega menu, WhatsApp, "Book a consultation". Full-screen menu on phones.
- **Hero**: "Your world of software / cloud / data …" beside a glowing night-lights globe centred on Africa, with network arcs from Lusaka.
- **Journey** (scroll-driven): the statement lights up word by word, the globe rises, zooms into Zambia, and gives way to a flight through clouds: "Discover the Neural ecosystem".
- **Platform dial**: a sticky disc with all 9 platform icons. Scrolling turns the dial, and each platform gets its own headline and an interactive product mock-up. Backgrounds alternate dark, cream and gold. Arrows and icons are clickable.
- **The route**: "Africa, on one cloud." A winding road with a plane that flies along as you scroll, through four districts (Software Avenue, Cloud & Data Way, People Street, Growth Row), each with photo or video cards and numbered **exits** that open platform details or pre-fill the consultation form.
- **Neural Enterprise Platform**: a gold section with an illustrative dashboard.
- **Meet Nuro**: a sticky AI section with a dotted sphere that morphs as you scroll, then an "Ask anything" board linking questions to answers, plus a software / people / both comparison.
- **Industries**: 10 tabs, each with a photo, outcomes, challenge, solution and stack.
- **How we work**: 4 steps, 6 engagement models and a security strip.
- **Solution finder** (3-question funnel), **consultation form** (3 steps), **FAQ**, a **"From Lusaka to everywhere"** closing section, and a footer with a dotted "Neural Cloud" wordmark and a newsletter signup.
- **Ask Nuro dock** (bottom centre): hover or tap, type a question, and the chatbot answers. **WhatsApp button** bottom right.

## Files

```
index.html            page structure
css/styles.css        all styling (brand tokens at the top)
js/data.js            content + configuration  ← edit this
js/app.js             interactions, scroll scenes, forms, funnel, dial, route
js/globe.js           canvas graphics: globe, AI sphere, dotted wordmark
js/land.js            land-dot data for the globe (from Natural Earth, public domain)
js/chat.js            Nuro chatbot + Ask dock
js/vendor/            Lucide icons (local copy)
assets/logo*.png      brand logo (light version for the dark theme)
assets/media/         stock photos and videos
```

## Media credits

- Photos: Pexels (free to use under the Pexels licence), photographers via pexels.com. Nine extra photos (`NCE_PX` in data.js) load from the Pexels CDN; download them into `assets/media/` to self-host.
- Videos: Mixkit (free under the Mixkit licence), clips: clouds 51105, data centre 24033, call centre 22987.
- Globe land outlines: Natural Earth (public domain).

You can swap any photo by replacing the file in `assets/media/` with one of the same name.

## Notes

- **Design direction**: the site follows the cinematic dark-and-gold style of the reference site, built with Neural Cloud's own palette (sun `#FFDE59`, navy `#00214D`, periwinkle `#5271FF`) and the Ubuntu font. This departs from the brand manual's "light theme first" rule, by request.
- All dashboards, product mock-ups and Nuro answers use illustrative sample data and are labelled as illustrative.
- Nuro on the website is a simple rule-based assistant. To connect a real AI, replace `handle()` in `js/chat.js` with a call to your backend.
- The Terms, Privacy and Cookies footer links point to the contact section until those pages exist.
- Adding `?shot` to the URL hides the loader and reveal animations, which is useful for screenshots.
- Visitors who prefer reduced motion get static versions of the animations.

## v3 redesign (Dec 2026)

The site was rebuilt as a light page with navy bands for the hero, the closing call-to-action and the footer. The scroll-driven globe, dial and flight-route scenes were removed.

- `index.html`: page structure. Sections in order: hero, what we do, products, services, industries, how we work, about, FAQ, contact.
- `css/site.css`: all styles. Animations use transform and opacity only, with no backdrop-filter.
- `js/main.js`: page behaviour (menu, product filter, detail sheets, industries, forms, smooth scroll).
- `js/logos.js`: the product logo family. `NCE_LOGO.mark(id)` draws a product's logo tile and `NCE_LOGO.word(name)` its wordmark. To add a product logo, add an entry to `G` with the same `id` as in `data.js`.
- `js/data.js`: all content (unchanged structure).
- `js/chat.js`: Nuro, the site assistant.

`css/styles.css`, `js/app.js` and `js/globe.js` belong to the previous version and are no longer loaded. The old version is backed up in `../nurocloud-backup/site-v2-*`.
