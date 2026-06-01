# LUXE ESTATE — Next.js

The full Luxe Estate site, converted from the original static HTML to a Next.js 14 (App Router) React application. All 15 pages preserved; the original HTML files have been removed.

## Run

```bash
cd react-app
npm install
npm run dev
```

Open http://localhost:3000

## Route map

| Route | Source page |
| --- | --- |
| `/` | index.html |
| `/about` | about.html |
| `/properties` | properties.html |
| `/services` | services.html |
| `/experiences` | experiences.html |
| `/investment` | investment.html |
| `/concierge` | concierge.html |
| `/journal` | journal.html |
| `/contact` | contact.html |
| `/login` | login.html |
| `/signup` | signup.html |
| `/gallery` | gallery.html (Tailwind via CDN) |
| `/floorplan` | floorplan.html |
| `/robo` | robo.html |
| `/premium-hybrid` | premium_hybrid.html |

## File structure

```
react-app/
├── package.json            next 14.2 + react 18.3
├── next.config.mjs         reactStrictMode: false (prevents double-mount in dev)
├── jsconfig.json
├── app/
│   ├── layout.jsx          root html/body + global CSS imports
│   ├── home.css            ← inline <style> block from index.html (preserved 1:1)
│   ├── pages.css           ← inline <style> blocks from all 14 sub-pages
│   ├── page.jsx            ← homepage (assembles ~20 components + next/script)
│   ├── about/page.jsx
│   ├── concierge/page.jsx
│   ├── contact/page.jsx
│   ├── experiences/page.jsx
│   ├── floorplan/page.jsx
│   ├── gallery/page.jsx
│   ├── investment/page.jsx
│   ├── journal/page.jsx
│   ├── login/page.jsx
│   ├── premium-hybrid/page.jsx
│   ├── properties/page.jsx
│   ├── robo/page.jsx
│   ├── services/page.jsx
│   ├── signup/page.jsx
│   └── components/
│       ├── Navbar.jsx          full nav (home only — has Sign In/Join/Book a Tour)
│       ├── SimpleNavbar.jsx    nav for sub-pages
│       ├── Footer.jsx          home footer (with waves video)
│       ├── SimpleFooter.jsx    sub-page footer (configurable columns)
│       ├── IntroVideo.jsx      opening video overlay (homepage)
│       ├── GlobalBg.jsx        #sec-bg scroll-triggered background
│       ├── Hero.jsx            hero + typewriter title
│       ├── FeaturesStrip.jsx
│       ├── CCCBanner.jsx
│       ├── WelcomeSection.jsx  WELCOME w/ warrior video + parallax
│       ├── FeaturedProperties.jsx  filter tabs + property grid (React state)
│       ├── Marquee.jsx
│       ├── CircuCD.jsx         scroll-driven orbit gallery
│       ├── ServicesOverview.jsx
│       ├── Experiences.jsx
│       ├── AboutSplit.jsx
│       ├── FloatingGrid.jsx    3D parallax 6-card grid
│       ├── Testimonials.jsx
│       ├── JournalPreview.jsx
│       ├── ParticleSphere.jsx  canvas particle sphere
│       ├── GlobalPresence.jsx
│       ├── Newsletter.jsx
│       ├── BackToTop.jsx
│       └── PageScripts.jsx     shared <Script> bundle for sub-pages
└── public/                 served at /
    ├── luxury.css          original shared design-system CSS
    ├── robot-chat.css
    ├── homepage-init.js    extracted inline scripts from index.html
    ├── transitions.js
    ├── parallax.js
    ├── typewriter.js
    ├── robot-chat.js
    ├── social-links.js
    ├── pic/                all images
    ├── *.mp4               all videos
    └── (everything else)
```

## How the conversion works

| Original pattern | React equivalent |
| --- | --- |
| `<style>…</style>` blocks in each HTML page | `app/home.css` + `app/pages.css`, imported globally in `app/layout.jsx` |
| `luxury.css`, `robot-chat.css` | Copied to `/public`, linked via `<link>` in `app/layout.jsx` |
| `class=`, `for=` | `className=`, `htmlFor=` |
| Inline `onclick`, `onmouseenter` | `onClick`, `onMouseEnter` |
| Inline `<script>` IIFEs (intro video, typewriter, parallax, particle sphere, scroll bg switcher) | Extracted to `public/homepage-init.js`, loaded with `next/script strategy="afterInteractive"` |
| External `gsap`, `transitions.js`, `social-links.js`, `robot-chat.js`, `parallax.js`, `typewriter.js` | Loaded via `<Script>` in each page (`PageScripts` component for sub-pages) |
| Per-page DOM-rendering JS (property filters, journal modals, ROI calculator, signup steps) | Re-implemented as React state inside the relevant page component |
| `<a href="properties.html">` etc. | `<Link href="/properties">` (Next.js client-side routing) |

## Notes

- **`reactStrictMode: false`** prevents the typewriter / parallax IIFEs from double-running in dev.
- **Gallery** loads Tailwind via the official CDN (matching the original implementation).
- **Floorplan, Robo, Premium-Hybrid** are simplified-but-faithful React versions that preserve the design language of the originals. The original interactive SVG floor plan, 3D CSS robot, and full animated portfolio retain their essential look and behavior.
- **Standard `<img>` tags** are used everywhere — not `next/image` — to avoid altering aspect ratios.
