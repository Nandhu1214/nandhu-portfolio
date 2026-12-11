# NANDHU — Cinematic Portfolio

Next.js (App Router, JavaScript) · Tailwind CSS v4 · GSAP + ScrollTrigger + SplitText · Lenis · React Three Fiber / Drei · React Bits (Magnet) · Lucide

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit content

| What | File |
|---|---|
| Name, SEO text, site URL, nav, **contact details** | `src/data/site.js` |
| Featured projects (titles, durations, thumbnails, **videos**, copy) | `src/data/projects.js` |
| Services, process steps, About copy & tags | `src/data/content.js` |
| Which 4 projects appear on the homepage | `FEATURED` in `src/data/projects.js` |
| Which services a project is filed under on `/work` | `services: ["3d" \| "2d" \| "ai"]` per project |
| Colours, fonts, utilities | `src/app/globals.css` (`@theme`) |

Set your domain with the `NEXT_PUBLIC_SITE_URL` env var (used for Open Graph and the sitemap).

## Pages

- `/` — homepage (hero, 4 featured projects, services, process, about, contact).
- `/work` — every project, filterable by service (`/work?service=3d|2d|ai`). Service cards on the homepage link here.
- `/work/<slug>` — project detail with film, overview, process and stills.

## Before launch — still placeholders

- **Contact**: WhatsApp is not set yet (hidden on the site until `placeholder` is false in `src/data/site.js`).
- **New studio pieces** (made with Claude in code, voiceover + music generated in ElevenLabs): `showreel-2026`, `ember-and-oak-promo` (fictional brand), `logo-animation-pack` (ORBIT and VOLT are fictional brands), `solar-system-in-numbers` (figures from NASA planetary fact sheets). These have sound; project pages offer "Play with sound".
- **Project films**: the four videos in `public/videos/` (10–12 s each, MP4 + WebM) are short motion pieces rendered in code for this site — a Three.js exploded smartphone, a piling-rig cutaway, a particle black hole, and a 2D Canvas power-grid explainer. Cards, posters and stills in `public/images/projects/` are frames from them. Replace them with your own full edits when ready (update `video`, `duration`, `thumbnail`, `gallery` in `src/data/projects.js`).
- **Project descriptions & per-project process copy** are draft wording; edit to match your process.
- **Service images / about camera** are low-res crops from the design reference (cleaned and upscaled). Replace files in `public/images/services` and `public/images/decorative` with original renders.

## Assets

- `public/images/profile/nandhu-portrait.jpg` — original photo.
- `public/images/profile/nandhu-cutout.webp` — background-removed version used in the hero and About (generated locally). If you replace the photo, provide a transparent PNG/WebP cutout with the same framing.
- `public/images/decorative/hero-ribbon-render.webp` — static render of the 3D ribbon, shown on mobile, tablets, reduced-motion and low-power devices.
- `public/og-image.jpg` — 1200×630 social preview (a capture of the hero).
- `public/og/<slug>.jpg` — 1200×630 share images per project (cropped from each cover). Regenerate if you change a cover.

## Behaviour notes

- The 3D ribbon (`src/components/effects/RibbonScene.jsx`) loads only on desktop with a fine pointer, WebGL and ≥4 CPU cores, after the page is idle, and pauses when off-screen.
- `prefers-reduced-motion` disables Lenis, GSAP entrances and parallax, and the 3D scene.
- Scroll reveals use data attributes (`data-reveal`, `data-reveal-lines`, `data-reveal-image`, `data-parallax`, `data-draw`) handled by `src/components/effects/Reveals.jsx`.

## Deploying to Vercel

Nothing has been deployed yet. When you are ready:

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repository. The framework preset is detected as Next.js; keep the default build command (`next build`) and output settings. Node 20.9+ is required (`engines` in `package.json`; `.nvmrc` pins 22).
3. No environment variables are required. The site has no backend, no API keys and no secrets.
4. Optional, once you own a domain: add it under **Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (Production) and redeploy.

How URLs behave (`src/lib/site-url.js`):

| Build | Canonical / Open Graph / sitemap origin | Indexing |
| --- | --- | --- |
| Vercel production | `NEXT_PUBLIC_SITE_URL`, else Vercel's production URL | allowed, `robots.txt` lists the sitemap |
| Vercel preview | same origin as production | `noindex` + `robots.txt` disallows all |
| Local `npm run build` | none (relative), sitemap empty | allowed |

Security headers (CSP, HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) are set in `next.config.mjs` for production builds only. If you embed a new third-party service (analytics, a YouTube embed other than `youtube-nocookie.com`, a form provider), add its host to the CSP there.

After the first deploy, check:

- `/robots.txt` and `/sitemap.xml` show the real domain.
- Share a project link in a private message to confirm the preview image.
- Optionally submit the sitemap in Google Search Console.

`.vercelignore` keeps `.claude/`, `docs/` and other non-site files out of the upload.
