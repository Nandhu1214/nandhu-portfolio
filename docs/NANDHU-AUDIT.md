# NANDHU Portfolio — Design & Technical Audit

Status: **audit only — no code changed.** Awaiting approval before implementation.

Sources inspected: `reference-full.webp` (1024×1536) and its six section crops, the asset pack, the
existing Next.js project in `nandhu-portfolio/`, and the installed skills (Frontend Design,
UI/UX Pro Max, GSAP ×8, Vercel React Best Practices, Composition Patterns, Web Design Guidelines,
Web App Testing).

> Measurements below were taken from the reference at 1024 px wide and converted to the 1440 px
> desktop target (×1.406). Colours were sampled from the reference with a box filter, not guessed.

> **Context:** a working build of this site already exists in this project from earlier sessions.
> This audit treats it as the baseline and records where it matches or drifts from the reference.

---

## 1. Design analysis

### 1.1 Overall layout and proportions

The reference is one continuous burgundy poster made of six horizontal bands, separated by
hairline rules (sampled `#5E342B`), with no gaps between bands.

| Band | Height @1024 | Height @1440 | Share of page |
|---|---|---|---|
| Hero + navigation | 570 px | ~802 px (≈ one desktop viewport) | 37.1 % |
| Featured projects | 200 px | ~281 px | 13.0 % |
| Services | 206 px | ~290 px | 13.4 % |
| Creative process | 154 px | ~217 px | 10.0 % |
| About | 257 px | ~361 px | 16.7 % |
| Contact (last band — no separate footer) | 149 px | ~210 px | 9.7 % |

Below the hero, every band uses the same **two-zone grid**: a narrow title column on the left
(≈ 20 % of the width, x ≈ 33–210 at 1024) and a content row on the right (≈ 75 %). The hero and
About break that grid on purpose, because they are portrait-led.

The page is dense rather than airy. Bands are compact, with about 20–30 px of padding at 1024
(30–40 px at 1440).

### 1.2 Typography hierarchy

| Role | Reference observation | Size @1440 (approx.) |
|---|---|---|
| Display wordmark "Nandhu" | High-contrast Didone, **black weight**, thick stems with hairline serifs and ball terminals, tight tracking, mixed case. Spans x 6 %–88 %; cap height ≈ 29 % of the hero. | ≈ 280–300 px font size |
| Hero headline | Heavy uppercase grotesk, 5 lines, very tight leading (≈ 0.92). Last line *IDEAS TO LIFE.* is italic/skewed in cream on an orange-red bar. | ≈ 56–58 px |
| Section headings | Same heavy uppercase grotesk, 2–3 stacked lines, full stop at the end ("WHAT / I CREATE."). | ≈ 44–48 px |
| Contact headline | Same family, **italic/skewed** throughout; second line on the red bar. | ≈ 60–64 px |
| Eyebrows | Small uppercase, very wide tracking (≈ 0.3 em): SPECIALIZING IN, SERVICES, PROCESS, ABOUT ME. | ≈ 11–12 px |
| Hero right label | "VISUAL / CREATOR / & MOTION / DESIGNER": medium uppercase, moderate tracking, short rule underneath. | ≈ 20–22 px |
| Card titles | Bold sentence case (projects) / bold uppercase + ↗ (services) / bold two-line centred (process). | ≈ 17–19 px |
| Body / meta | Clean sans; hero sub-copy 3 lines; card categories muted. | ≈ 15–17 px |
| Navigation | Uppercase, medium weight, slight tracking; "HIRE ME ↗" in a cream pill. | ≈ 15–16 px |

Fonts specified: **Bodoni Moda** (display), **Space Grotesk** (headings), **Inter** (body). The
reference headline looks slightly wider and rounder than Space Grotesk. It is kept, as specified,
and its size and weight are compensated instead.

### 1.3 Colour distribution (sampled)

| Zone | Sampled | Meaning |
|---|---|---|
| Hero base (behind headline) | `#2E120B` | dark burgundy field |
| Hero top-left light beam | `#A34A27` | warm diagonal key light (matches the portrait's own light) |
| Hero right (behind ribbon/list) | `#7A2D2E` | wine red |
| Projects band | `#330E0A` | burgundy |
| Services band | `#270B08` | darkest wine |
| Process band | `#290D09` | dark wine |
| Process card fill | `#4A160E` | raised burgundy |
| About band | `#5F170E` → `#48110F` | **warmest/brightest band**, crimson glow behind the portrait |
| Contact band | `#361512` | burgundy |
| Highlight bar ("IDEAS TO LIFE." etc.) | ≈ `#A33C27`–`#B9472C` | burnt orange-red |
| Cream text / CTA pills | ≈ `#F8E5CB` / `#DFBFA0` (shaded) | warm cream |

Roughly **85 % burgundy/wine field, 10 % cream type, 5 % burnt-orange accent**. The accent appears
only in highlight bars, process badges, small arrows and rules.

### 1.4 Portrait positioning and masking

- **Hero:** a cut-out portrait (no rectangle) centred at x ≈ 50 %. Hair top ≈ 13 % of hero
  height, chin ≈ 65 %, shoulders fill ≈ 22 %–80 % of the width and are cropped by the band's bottom
  edge. The head sits **in front of** the wordmark and covers the "d", so the word reads
  "Nan·hu". Warm rim light on the left.
- **About:** the portrait sits in a **crimson disc** (≈ 400 px at 1440). The hair **breaks out of
  the top** of the circle, the shoulders are clipped to it, and the disc itself is **cut by the
  band's bottom edge**. A thin burnt-orange arc traces the disc's left side, and an L-shaped corner
  bracket sits top-left.
- The reference's About photo is a **different pose** (profile, looking right). Only one real photo
  was supplied, so the same photo is reused — see Missing assets.

### 1.5 Hero composition (layer order, back → front)

1. Radial burgundy field plus the diagonal warm light beam from the top-left.
2. Wordmark "Nandhu" (top, left-aligned, x 6 %).
3. Satin ribbon sweeping from behind the right shoulder to the right edge (y ≈ 40–75 %).
4. Portrait cut-out.
5. Left column: ↘ orange arrow, 5-line headline, 3-line sub-copy, two pill buttons (solid cream
   "VIEW MY WORK ↗", outline "LET'S TALK 💬").
6. Right column: "VISUAL CREATOR & MOTION DESIGNER" with a rule (top), then "SPECIALIZING IN" with
   4 rows (icon + label, hairline separators) at the bottom.
7. Navigation on top: monogram left, links plus the HIRE ME pill right; transparent.

### 1.6 Project gallery

- Title column: orange rule → "FEATURED / PROJECTS" → small orange ↗.
- **4 cards in one row**, each ≈ 186×115 at 1024 (≈ 262×162 at 1440, ~16:10), gap ≈ 10 px.
  Radius ≈ 6 px, thin light border.
- On each thumbnail: white ring play icon top-left; dark rounded **duration pill** bottom-right.
- Below: bold title, muted category. No numbering.

### 1.7 Service cards

- Title column: eyebrow SERVICES → "WHAT / I CREATE." → short cream rule.
- **3 cards**, each ≈ 255×175 at 1024 (≈ 360×245 at 1440).
- The image fills the top ≈ 60 % at ≈ 2.4:1 and fades into the card body. Below it: bold uppercase
  title + ↗, then 2 lines of muted description. Border ≈ cream 15–20 %, radius ≈ 8 px, faint inner
  glow.

### 1.8 Process timeline

- Title column: eyebrow PROCESS → "MY / CREATIVE / PROCESS." (3 lines).
- **4 cards**, each ≈ 185×120 at 1024, joined by **→ arrows** in the gaps. That row of arrows is
  the timeline.
- Each card: red **number badge** (01–04) + line icon in a top row, **two-line centred title**,
  two-line centred description. Warmer card fill (`#4A160E`) than the band.

### 1.9 About section

Three zones: **portrait disc** (left, ≈ 30 %), **text** (centre, ≈ 37 %), **vintage cinema camera**
(right edge, ≈ 23 %, with a ribbon swoosh at the bottom).

The text stack is: eyebrow ABOUT ME → "NOT JUST VIDEOS." / "VISUAL EXPERIENCES." (second line on
the red bar) → 4-line paragraph → four outline pill tags (3D · 2D · AI · Storytelling).

### 1.10 Contact section

- Left: italic two-line headline "HAVE AN IDEA?" / "LET'S MAKE IT REAL." (second line on the red
  bar), ≈ 45 % of the width.
- A thin **vertical rule**.
- Four contact rows: **bare line icons** (no circles) + handle — email, Instagram, YouTube, WhatsApp.
- Right: large cream pill "START A PROJECT ↗".
- A satin ribbon swoosh in the bottom-right corner. **The reference has no separate footer.**

### 1.11 Borders, shadows, gradients and decoration

- **Borders:** 1 px cream at 12–20 % on cards; hairline band separators; pills use a 1 px cream
  outline (outline variant).
- **Radii:** cards 6–10 px (deliberately small — not "bubbly"); pills fully rounded; disc fully
  circular.
- **Shadows:** soft dark drop shadows under cards and the portrait; a warm glow under the solid
  CTA; a faint inner top highlight on cards.
- **Gradients:** radial burgundy fields per band, the diagonal light beam, crimson radial behind the
  About disc, image-to-card fades on the services.
- **Decoration (used sparingly):** satin ribbon (hero, about, contact), cinema camera (about),
  L-shaped corner brackets (about), the ↘ / ↗ orange arrows, skewed red highlight bars (three
  places: hero, about, contact).

---

## 2. Asset audit

### 2.1 Supplied asset pack

| File | Dimensions | Intended usage | Original or crop | Optimization needed |
|---|---|---|---|---|
| `images/profile/nandhu-portrait-original.jpg` | 1254×1254 | Hero + About portrait | **Original photo** | Yes: background removal for the hero/About cut-out; WebP/AVIF delivery via `next/image`. **Preserve unaltered.** |
| `images/profile/nandhu-portrait-square.jpg` | 1254×1254 | Square portrait | Original (**byte-identical duplicate** of the above) | No; redundant — not a distinct crop |
| `images/projects/smartphone-internal-design-reference.webp` | 195×118 | Project thumbnail | **Reference crop** | Yes: far too small for a 262 px card at 2× DPR (needs ≥ 1100 px wide); has baked-in play icon, duration and border |
| `images/projects/steel-pile-reference.webp` | 187×118 | Project thumbnail | Reference crop | Same as above |
| `images/projects/black-hole-reference.webp` | 186×118 | Project thumbnail | Reference crop | Same as above |
| `images/projects/power-grid-reference.webp` | 186×118 | Project thumbnail | Reference crop | Same as above |
| `images/services/3d-animation-camera-reference.webp` | 259×111 | Service card image | Reference crop | Yes: needs ≥ 720×300 (2× of 360×150) |
| `images/services/2d-motion-graphics-reference.webp` | 250×111 | Service card image | Reference crop | Same as above |
| `images/services/ai-video-production-reference.webp` | 258×111 | Service card image | Reference crop | Same as above |
| `images/decorative/hero-ribbon-reference.webp` | 324×330 | Hero ribbon | Reference crop | **Unusable as-is**: contains the "Specializing in" list and part of the jacket. Rebuilt as a 3D ribbon. |
| `images/decorative/about-camera-reference.webp` | 207×257 | About camera | Reference crop | Yes: low-res; has a baked-in corner bracket and a hard top edge |
| `images/decorative/brand-monogram-reference.webp` | 70×53 | Logo reference | Reference crop | Reference only; the logo is an SVG |
| `brand/nandhu-monogram-concept.svg` | vector (120×80 viewBox) | Logo / favicon | Concept | No. Note: three parallelograms; the reference shows a bold italic **N**. Needs final approval. |
| `brand/design-tokens.css` | — | Colour + font tokens | Original | No |
| `reference-full.webp` + `reference_sections/*` | 1024 wide | **Design authority only** | Reference | Never shipped |

### 2.2 Assets currently in the project (`public/`)

| File | Dimensions | Usage | Origin | Status |
|---|---|---|---|---|
| `images/profile/nandhu-portrait.jpg` | 1254×1254 | Original-photo copy (re-encoded q88) | From the original | OK |
| `images/profile/nandhu-cutout.webp` | 1254×1254, alpha | Hero + About cut-out | Derived locally from the original (background removed with rembg, on this machine) | OK; appearance unchanged |
| `images/services/*.webp` (×3) | ~1030×444 | Service images | Reference crops upscaled ×4 | **Soft — replace** |
| `images/decorative/about-camera.webp` | 621×771 | About camera | Reference crop upscaled ×3 | **Soft — replace** |
| `images/decorative/hero-ribbon-render.webp` | 1440×1296, alpha | Static ribbon fallback | Rendered from the site's own 3D scene | OK |
| `images/projects/*-cover / -still-2 / -still-3 / -title / -earths.webp` (×24) | 1280×720 | Card covers + project-page stills | Frames from the code-rendered films | OK as placeholders |
| `videos/*.mp4` + `*.webm` (8 films ×2) | 1280×720, 10–32 s | Project films | **Code-rendered concept/placeholder films** (4 with ElevenLabs audio) | Replace with real films where available |
| `captions/*.vtt` (×2) | — | Captions for the narrated films | Generated from word timings | OK |
| `og-image.jpg` | 1200×630 | Social preview | Screenshot of the hero | Regenerate after the hero is final |

### 2.3 Missing assets — replacement checklist

| # | Asset | Why it's needed | Spec |
|---|---|---|---|
| 1 | **Real project videos** (smartphone, steel pile, black holes, power grid) | Cards show films; current ones are code-made placeholders | MP4 H.264 + optional WebM, 1920×1080, or YouTube IDs |
| 2 | **Actual durations** | Card pills / runtime | mm:ss per film |
| 3 | **Original project thumbnails** | Supplied crops are 186 px wide | ≥ 1600×1000 (16:10), no baked-in UI |
| 4 | **Service images** (camera lens, 2D layers, AI chip) | Current are upscaled crops | ≥ 1440×600 (≈ 2.4:1) |
| 5 | **About-section portrait** (profile pose, as in the reference) | Reference uses a second photo | Original photo, ideally on a plain background, ≥ 1200 px |
| 6 | **Cinema camera render** (About) | Current is an upscaled crop | ≥ 800×1000, transparent or burgundy background |
| 7 | **WhatsApp number** | Contact row (currently hidden) | `https://wa.me/<country><number>` |
| 8 | **Final logo / monogram approval** | Concept SVG ≠ reference "N" | SVG |
| 9 | **Production domain** | Open Graph, sitemap, canonical URLs | e.g. `https://…` |
| 10 | **Project descriptions + real process notes** | Current copy is draft | 2–3 sentences + 4 steps per project |
| 11 | **Email confirmation** | `nandhu799479@gmail.com` differs from the account email (`…470`) | Confirm which one |

Content rule: no clients, results, testimonials or metrics are invented. Fictional brands in the
concept pieces (Ember & Oak, ORBIT, VOLT) are labelled as self-initiated.

---

## 3. Design system

UI/UX Pro Max's generated system proposed a navy/rose "OLED dark" palette with Inter + Playfair.
**Rejected** — it conflicts with the supplied reference, which is the design authority. Its
structural rules are adopted: one dominant hero CTA, 4.5:1 contrast, visible focus, 44 px touch
targets, reduced motion, and test widths 375/768/1024/1440. Frontend Design's guidance is applied
the same way: the reference's own conventions (eyebrows, arrows, highlight bars) are kept because
the brief pins them down; generic additions not in the reference are excluded (decorative
numbering, scattered fade-ups).

### 3.1 Colour tokens

| Token | Value | Use |
|---|---|---|
| `--color-wine` | `#210B09` | page base, darkest bands |
| `--color-burgundy` | `#35120E` | hero / projects / contact bands |
| `--color-deep-red` | `#591C18` | raised fills, About glow base |
| `--color-burnt` | `#A33C27` | highlight bars, badges, rules |
| `--color-ember` | `#E87948` | arrows, hover, focus ring |
| `--color-cream` | `#F8E5CB` | primary type, CTA pills |
| `--color-muted` | `#C8B5A5` | secondary type (≈ 9:1 on wine — passes AA) |
| `--color-line` | cream @ 16 % | hairlines, card borders |
| Band fills (derived from the samples) | `#270B08` services · `#290D09` process · `#5F170E→#48110F` about | per-band variation |

### 3.2 Typography system

| Style | Family / weight | Size (mobile → desktop) | Leading / tracking |
|---|---|---|---|
| Display wordmark | Bodoni Moda 900, opsz 11 | 22vw → 19.6vw (max 19rem) | 0.8 / −0.045em |
| Hero headline | Space Grotesk 700, uppercase | 2.35rem → 4.05vw (max 4.1rem) | 0.92 / −0.01em |
| Section heading (H2) | Space Grotesk 700, uppercase | 2.3rem → 3.1vw (max 3.1rem) | 0.92 |
| Contact headline | Space Grotesk 700, skewed −7° | 1.9rem → 4.3vw (max 4.4rem) | 0.98 |
| Card title (H3) | Space Grotesk 700 | 1.08–1.2rem | 1.2 |
| Eyebrow | Space Grotesk 500–700, uppercase | 0.6875–0.7rem | 0.3em |
| Body | Inter 400 | 1rem → 1.05–1.15rem | 1.6, ≤ 65 ch |
| Meta / category | Inter 400 | 0.85–0.9rem | 1.4 |
| Numerals | tabular-nums | durations, badges | — |

Loading: `next/font/google` (self-hosted, `display: swap`, CSS variables), no external requests.
`text-wrap: balance` on headings, `pretty` on paragraphs.

### 3.3 Spacing scale

4-px base: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96`.

| Context | Value |
|---|---|
| Section padding | mobile 64 px · desktop 56–80 px (compact, per the reference) |
| Title-column ↔ content gap | 40–48 px |
| Card gap | 16–20 px |
| Card padding | 20–24 px |

### 3.4 Breakpoints and containers

| Name | Width | Layout intent |
|---|---|---|
| base | 390 | single column; hero recomposed (wordmark → portrait → headline → CTAs → 2×2 list) |
| `sm` | 640 | 2-column project grid |
| `md` | 768 | tablet: hero copy + list side by side, 3 service cards |
| `lg` | 1024 | full desktop composition (absolute hero layers, two-zone grids) |
| `xl` | 1280 | 4-up project row, About camera visible |
| target | 1440 | design reference size |

Container: `max-width 1440px`, gutter `clamp(20px, 4.2vw, 64px)`.

### 3.5 Grid structure

- **Two-zone section grid** (projects, services, process): `minmax(210px, .75fr) 4fr`, gap 40–48 px.
- **Hero:** 12 columns at `lg` — copy in columns 1–4, portrait centred over columns 4–9,
  right rail in columns 10–12.
- **About:** `.85fr 1.15fr .4fr` at `xl` (disc · text · camera).
- **Contact:** `auto auto 1fr auto` (headline · rule · contacts · CTA).

### 3.6 Buttons

| Variant | Style | Heights |
|---|---|---|
| Solid | Cream fill, wine text, bold uppercase, tracking 0.05em, ↗ icon, warm glow shadow | sm 40 · md 48 · lg 56–64 |
| Outline | 1 px cream @ 45 %, cream text | same |

States: hover (lighter fill / full-opacity border), `:focus-visible` ember ring 2 px + offset 3 px,
icon nudges ↗ on hover. Magnetic pull on desktop pointers only, applied by composition
(`<Magnetic>`), never by a boolean prop.

### 3.7 Cards

| Card | Radius | Border | Fill | Details |
|---|---|---|---|---|
| Project | 10 px | cream 10 % → ember 60 % on hover | media | 16:10 media; play ring TL; duration pill BR; image zoom 1.07 on hover |
| Service | 10 px | cream 20 % | `deep-red → wine` gradient | 2.5:1 image fading into the body; uppercase title + ↗ |
| Process | 10 px | cream 15 % | `rgba(122,31,26,.42) → rgba(53,18,14,.55)` | badge + icon row; centred two-line title |
| Tag pill | full | cream 45 % | — | hover: ember |

### 3.8 Animation principles

1. **One orchestrated moment:** the hero entrance (wordmark letters rise, portrait settles, headline
   lines unmask, highlight bar wipes, rails slide in).
2. **Editorial signature:** section headlines unmask line by line once.
3. **Groups, not elements:** cards and timeline steps stagger in as a batch, once.
4. **Depth on desktop only:** scrubbed hero parallax and pointer drift (`quickTo`), About camera
   parallax.
5. **Responsive motion:** hover zoom, magnetic CTAs, hover video previews (fine pointers only).
6. **Rules** (GSAP Performance + Web Design Guidelines):
   - Animate transform and opacity only.
   - Set `will-change` only while a tween runs.
   - No filter or `clip-path` animation.
   - No `transition: all`.
   - Clean up with `useGSAP` scope and `matchMedia`.
   - Pause off-screen media; the 3D ribbon settles after 12 s.
   - **`prefers-reduced-motion` disables Lenis, all GSAP motion, 3D and autoplay.**
7. Easing: `expo.out` for entrances (1.0–1.6 s), `power3.out` for groups, `none` for scrub.

---

## 4. Technical architecture

### 4.1 Stack (no new dependencies required)

Next.js 16.4 App Router (Cache Components on) · React 19.3 · **JavaScript** · Tailwind CSS 4.3 ·
GSAP 3.15 + ScrollTrigger + SplitText + `@gsap/react` · Lenis 1.3 · React Three Fiber 9 + Drei 10
(hero ribbon only) · lucide-react · Magnet from React Bits (vendored, MIT).

### 4.2 Component structure

```
src/
  app/
    layout.js            fonts, metadata/OG/JSON-LD, <SmoothScroll>
    page.js              home: Navbar · Hero · FeaturedProjects · Services · Process · About · Contact · Footer
    work/[slug]/page.js  project detail (SSG via generateStaticParams)
    not-found.js · sitemap.js · robots.js · icon.svg · globals.css (tokens + utilities)
  components/
    layout/    Navbar (client) · Footer
    sections/  Hero (server markup) + HeroMotion (client motion) · FeaturedProjects · Services
               Process (Step, Connector) · About · Contact
    projects/  ProjectCard · HoverPreview (client) · ProjectVideo (client)
    effects/   SmoothScroll · Reveals · RevealText · HeroRibbon + RibbonScene (lazy 3D) · Magnet
    ui/        Button + Magnetic · SectionHeading + Rule · Icon · BrandIcons · Monogram
  data/        site.js (identity, nav, contact) · projects.js · content.js (services, process, about)
  lib/gsap.js  single plugin registration point
  hooks/       useMediaQuery.js  ← currently unused; delete
```

Principles applied:
- **Server Components by default.** Client islands only for motion, navigation state, video and 3D
  (React Best Practices `server-serialization`, `bundle-dynamic-imports`).
- **Composition over boolean props**, and children passed into client wrappers
  (`HeroMotion`, `Magnetic`, `SectionHeading` + `Rule`) (Composition Patterns).

### 4.3 Routing strategy

| Route | Rendering | Notes |
|---|---|---|
| `/` | static | single scrolling page; hash anchors `#work #services #process #about #contact` driven by Lenis |
| `/work/[slug]` | static per project | 8 pages prerendered via `generateStaticParams`; unknown slugs → `notFound()` (served with `noindex`) |

`dynamicParams` is not used (it is incompatible with Cache Components).

### 4.4 Animation architecture

| Layer | Owner | Responsibility |
|---|---|---|
| Scroll | `SmoothScroll` | Lenis driven by `gsap.ticker`, synced to `ScrollTrigger.update`; skipped under reduced motion |
| Hero | `HeroMotion` | entrance timeline + desktop parallax/drift inside `useGSAP` scope and `gsap.matchMedia` |
| Page | `Reveals` | one controller per page, **scoped to its `<main>`**: Next keeps visited routes mounted but hidden, so document-wide queries are unsafe |
| CSS | — | hover states only, with explicit `transition-property` lists |
| 3D | `HeroRibbon` | idle-mounted only on capable desktops, IntersectionObserver pause, settles after 12 s, static render fallback |

### 4.5 Asset management

- Everything lives in `public/` by type (`images/{profile,projects,services,decorative}`,
  `videos`, `captions`) and is referenced **only** from `src/data/*`.
- Images go through `next/image` with AVIF/WebP, `sizes`, and `qualities: [75,85,90]` (required in
  Next 16). The hero portrait uses `preload`.
- **Cache-busting rule:** a replaced image gets a new filename, because the optimizer caches by URL.

### 4.6 Project data structure

```js
{
  slug, title, category, discipline, duration /* "m:ss" | null */, year,
  thumbnail, thumbnailAlt,
  video: { src, webm?, poster?, hasAudio?, captions? } | { youtubeId } | null,
  summary, description: [..], process: [{ title, text }], tools: [..], gallery: [..]
}
```

Order is controlled by one `ORDER` array. `video: null` renders an honest "Full film coming soon"
state, never a fake player.

### 4.7 Video playback strategy

| Surface | Behaviour |
|---|---|
| Cards | Poster image only. Desktop fine-pointer hover plays a **muted preview**, `preload="none"`, loaded on first hover, one at a time. |
| Project page | `<video controls muted loop playsInline preload="none">` with an MP4 (H.264) + WebM (VP9) fallback, poster, and captions track. It autoplays muted only while ≥ 35 % visible, and not at all under reduced motion or data saver. A **"Play with sound"** button restarts with audio. |
| YouTube | Click-to-load facade (`youtube-nocookie`); no iframe until clicked. |
| Rule | Never more than one video playing at once. |

### 4.8 Responsive implementation

Mobile-first Tailwind with dedicated recompositions rather than scaling:

| Area | Mobile | Desktop |
|---|---|---|
| Hero | Stacked stage; centred wordmark; portrait overlapping it; 2×2 specialisation grid | Absolute layers |
| Projects | Swipe rail with scroll-snap and gutter padding | 2-col at `sm`, 4-col at `xl` |
| Process | Vertical stack with ↓ connectors | Horizontal row with → |
| About | Centred disc | Disc sinks into the band edge |
| Navigation | Full-screen menu (Escape, focus-safe) | Inline links |

Global guards: `overflow-x: clip` on the body, `scroll-padding-top` for the fixed nav, safe-area
padding where needed.

---

## 5. Implementation plan

Each stage ends with a **Playwright side-by-side check** against the matching reference crop at
1440 px, plus 1280 / 768 / 390 px screenshots, an overflow check and a console-error check
(Web App Testing).

Because a build already exists, each stage is a **verify-and-refine pass** with explicit
acceptance criteria, not a rewrite. Status reflects the current build.

| # | Stage | Key tasks | Skills | Acceptance criteria | Current status |
|---|---|---|---|---|---|
| 1 | Design system & global layout | Tokens in `@theme`; type scale; container + two-zone grid utilities; delete unused `useMediaQuery` | Frontend Design, UI/UX Pro Max | Tokens match §3; no raw hex in components except band fills | Mostly done |
| 2 | Navigation | Monogram, links, HIRE ME pill, scroll background, mobile menu (no numbering), Lenis anchors | Composition, WDG | 24 px+ targets, Escape closes, focus visible, `aria-expanded` correct | Done |
| 3 | Hero | Heavy wordmark (6 %–88 %), portrait (hair ≈ 13 %, covers "d"), ribbon, beam, rails, CTAs; mobile recomposition | Frontend Design, GSAP | Side-by-side matches §1.5 within ±3 % positions | Done, re-verify |
| 4 | Featured projects | Title column + cards; **decide 4 vs 8 cards** (see decisions) | Composition | Card ≈ 262 px wide at 1440; play ring + pill; no numbering | Done (8 cards) |
| 5 | Services | 3 cards, 2.5:1 imagery, ↗ titles, rule under heading | Frontend Design | Matches §1.7; real images when supplied | Done (soft images) |
| 6 | Creative process | Badge + icon cards, two-line titles, → / ↓ connectors | Composition | Matches §1.8 at all widths | Done |
| 7 | About | Disc sinking into the edge, hair breakout, arc, bracket, camera, tags | Frontend Design | Matches §1.9; second portrait when supplied | Done (one photo) |
| 8 | Contact | Skewed headline + bar, rule, bare-icon rows, large CTA, ribbon swoosh; **decide footer** | WDG | Matches §1.10; WhatsApp when supplied | Done |
| 9 | Animations | Audit against §3.8; verify cleanup on route changes; reduced-motion pass on mobile too | GSAP ×3 | No CLS from reveals; no errors after navigation; reduced motion = static | Mostly done; mobile reduced-motion pass outstanding |
| 10 | Responsive refinement | 390 / 768 / 1024 / 1280 / 1440 passes; landscape phone; 320 px floor | UI/UX Pro Max | Zero horizontal overflow; no clipped type; targets ≥ 44 px on touch | Done at 4 widths; 1024, 320 and landscape outstanding |
| 11 | Performance | Lighthouse/Web Vitals run; image `sizes` audit; font subset; video weights (showreel 5 MB); OG regeneration | React Best Practices, GSAP Perf | LCP < 2.5 s (lab), CLS < 0.1, JS for `/` reviewed | Not yet measured |
| 12 | Browser testing | Playwright: navigation, anchors, menu, keyboard path, hover preview, sound button, captions, back-navigation, 404; production build | Web App Testing, WDG | All pass on a production build | Partially done |

### Decisions needed from you before implementation

1. **Featured projects: 4 cards (as in the reference) or all 8?** Options: (a) show 4 on the
   homepage plus a "View all work" link to a new `/work` index, (b) keep 8 in two rows (current).
2. **Footer:** the reference ends at the contact band. Keep the current cinematic footer, or end
   at contact like the reference?
3. **Monogram:** keep the three-parallelogram concept SVG, or switch to a bold italic "N" closer to
   the reference?
4. **Which email is correct:** `nandhu799479@gmail.com` (currently on the site) or the account
   email ending `…470`?
5. **Placeholder films:** keep the code-rendered films until real ones arrive, or show "coming
   soon" states instead?
