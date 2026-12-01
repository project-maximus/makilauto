# Makil Auto

Marketing site for Makil Auto, a collision and mechanical repair shop at
2305 Markham Rd, Scarborough.

Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP · deploys to Vercel.

**Status: the Home page is built and awaiting approval.** The rest of the site
map is not built yet. See [TODO.md](TODO.md) for every fact still to confirm.

---

## Setup

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run check:seo  # fails if any title is outside 50–60 chars or
                   # any meta description outside 150–160
```

`npm install` will ask you to approve two native post-install scripts
(`@tailwindcss/oxide` and `sharp`). Both are required.

---

## Editing content without touching components

All copy, prices and FAQs live in typed data files. Change the data; the
components follow. TypeScript will tell you if a required field is missing.

| File | Holds |
|---|---|
| `lib/site.ts` | **Name, address, phone, hours, geo, rating.** The single source of truth — the header, footer, schema and `llms.txt` all read from here, which is what keeps NAP identical on every page. |
| `content/services.ts` | The three hubs and their 14 services: names, promises, two-sentence answers, from-prices, durations, what is included, signs you need it, numbered steps. |
| `content/faqs.ts` | 25 questions in 5 categories. Answers are held to 40–60 words. |
| `content/proof.ts` | Credentials, reviews, the 12 shop photos, the before-and-after pairs. |
| `content/footnotes.ts` | The numbered notes at the foot of the Home page. |
| `content/types.ts` | The shapes the above must satisfy. |
| `lib/seo.ts` | One title and description per page, length-checked by `npm run check:seo`. |

### Adding a price

Set `fromPrice` on the service in `content/services.ts`:

```ts
fromPrice: "$129",   // null means "quoted after we see the vehicle"
duration: "About an hour",
```

Then add a footnote in `content/footnotes.ts` saying what the price covers, and
reference it with `<Fn notes={homeFootnotes} id="your-id" />`. **Every price and
every claim on a page carries a numbered footnote** — that is the rule the page
is built on, not a nicety.

### Adding a review

Reviews are deliberately empty in `content/proof.ts`. Only add entries that a
visitor can find on the Google Business Profile, with the real name, source and
date. The section renders a plain explanation while the array is empty, so it
never looks broken.

### The hero image

`components/home/HeroMedia.tsx` looks in `public/media/` at build time and uses
whatever it finds, so no code change is needed:

| File | What happens |
|---|---|
| `public/media/hero.mp4` (or `.webm`) | Played as the hero footage, muted and looping |
| `public/media/hero.jpg` (or `.jpeg`, `.png`, `.webp`, `.avif`) | Used as the still — and as the video's poster frame if both exist |
| neither | A labelled grey frame saying which shot is wanted |

The still is rendered with `next/image` (`fill`, `priority`), so it is the LCP
element and is served as AVIF/WebP.

**The scrim is measured, not eyeballed.** The hero text sits over a photograph,
so a DOM contrast check is useless there — it can only see `background-color`.
The gradient stops in `Hero.tsx` were set by rendering the hero twice (once
normally, once with the text made transparent), diffing the two to find the
glyph pixels, and comparing each glyph against the pixel underneath it. The
worst case currently clears 7.9:1 at both 375 and 1280. **If you change the
photograph, re-measure** — a brighter image will quietly break the small labels
first.

### Replacing a placeholder photo

Placeholders are `<Photo caption="Photo: what it shows" />` — a neutral grey
frame labelled with the shot it is waiting for, so it can never be mistaken for
finished artwork. To replace one, swap `components/ui/Photo.tsx` for
`next/image` with a real `src` and a real `alt`, and drop the caption prop.

---

## Analytics and verification

Nothing loads unless the matching environment variable is set, so development
and preview builds stay clean. Create `.env.local` (and set the same keys in
Vercel → Settings → Environment Variables):

```bash
NEXT_PUBLIC_SITE_URL=https://www.makilauto.com   # canonicals, sitemap, OG URLs
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX                  # Google Analytics 4
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX                   # Google Tag Manager
NEXT_PUBLIC_CLARITY_ID=xxxxxxxxxx                # Microsoft Clarity
NEXT_PUBLIC_GSC_VERIFICATION=xxxxxxxx            # Search Console meta tag
```

The tags are wired in `components/layout/Analytics.tsx`. GTM and GA4 can both
be set; if you manage GA4 through GTM, set only `NEXT_PUBLIC_GTM_ID`.

Search Console verification is emitted by `app/layout.tsx` via Next's
`metadata.verification`, so no file upload is needed.

---

## How the design is put together

**Tokens.** Colours, radii and fonts are CSS custom properties in
`app/globals.css`, exposed to Tailwind through `@theme inline`. Components use
semantic names (`bg-surface`, `text-muted`, `border-hairline`), never raw hex,
so light and dark mode both follow from one place.

**Accent.** `#784421`, sampled from the supplied logo. It is the only accent and
stays under about 10% of any screen: primary button, active link, one highlight
per section. Dark mode uses `#C9854B` — the same hue lightened, because the
original only reaches 2.1:1 on the dark surface. There is no second accent.

**Type.** Archivo (semi-expanded, heavy) for headlines, IBM Plex Sans for
reading, loaded through `next/font` so there is no layout shift. Tabular
numerals are on for prices, hours and specs. Two typefaces, no more.

**Shape.** Cards 20px radius, inner elements 12px, pill buttons, 1px hairlines,
no shadows. The one decorative device is the thin measurement rule (`.mk-rule`).

**The logo** is used exactly as supplied and is never recoloured or redrawn.
Part of the mark is black, so in dark mode it sits on a white plate rather than
being filtered. See TODO item 30.

**Light and dark both follow the visitor's system setting** — there is no theme
switch in the interface. `components/layout/theme.ts` sets the class before
paint so there is no flash of the wrong theme.

**Icons** are in `components/ui/icons.tsx`: stroke-only line drawings on a 24
grid, in `currentColor`, never filled. In the header the phone is an icon
button in a circle (the client asked for that specifically, overriding the
brief's "no icons in circles" line); elsewhere the phone icon sits beside the
number.

**The header** is two floating bars split by a seam that carries the one accent
mark on the page. The left bar holds the mark and the five words, the right one
the action, the phone and the menu button. The menu button opens a full panel
with the rest of the site map, the three doors and the one action; Escape and
the close button both dismiss it.

### Motion

- Sections fade and rise 16px over 600ms, ease-out, **once** —
  `components/ui/Reveal.tsx`, an IntersectionObserver, not a scroll listener.
- Links: underline grows from the left (`.mk-underline`). Cards: border darkens
  on hover. No lift, no shadow.
- **GSAP ScrollTrigger is used on exactly two things**: the four-step repair
  stepper and the "Aligned, then calibrated" chapter. GSAP is dynamically
  imported, so it is not in the initial bundle.
- The stepper animates the marker dots and the fill line only. Text opacity is
  left alone deliberately, so every step stays above 4.5:1 mid-scroll.
- `prefers-reduced-motion` is honoured everywhere: the observers resolve
  immediately, no ScrollTrigger is created, and the diagram renders in its
  finished state.

---

## SEO

- One title (50–60 chars) and description (150–160) per page in `lib/seo.ts`,
  enforced by `npm run check:seo`.
- One `<h1>` per page; heading order runs without skips.
- `AutoRepair` and `FAQPage` JSON-LD in `lib/schema.tsx`. **Fields that are
  still unconfirmed are omitted rather than guessed** — no `aggregateRating`
  until the rating is real, no `geo` until the unit number is settled, no
  `sameAs` until the profile URLs are confirmed. The schema never claims
  anything the page does not show.
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, canonical tags, a real
  404 at `app/not-found.tsx`, and an Open Graph image at
  `app/opengraph-image.tsx`.
- 301 redirects from old URLs are in `next.config.ts` — **these are informed
  guesses** and must be replaced with the real list before cutover (TODO 31).

---

## Quality bar, and how it was checked

Verified against the running page with a headless browser at 375, 768, 1280 and
1920, in both light and dark mode:

- **Contrast:** 0 failures. Every text node was composited against its real
  painted background (including opacity) and measured against 4.5:1, or 3:1 for
  large text.
- **Horizontal overflow:** none at any of the four widths.
- **Keyboard:** tab order runs header → hero → sections in document order, with
  a visible 2px focus ring on every control and a working skip link.
- **Reduced motion:** verified — GSAP is never even downloaded, the stepper
  and diagram render in their finished state, and no text is left faded.
- **Targets:** every control is at least 44px tall. The two exceptions are the
  footnote superscripts (inline in a sentence — exempt under WCAG 2.5.8) and
  the footnote back-links, which are 24×24.
- **Semantics:** one `<h1>`, no heading-level skips, every image has `alt`.

Not yet measured: Lighthouse performance. The build is fully static (115 kB
first load JS) and the hero video is not yet in place, so LCP should be
measured once real media lands.

---

## Project layout

```
app/              routes, layout, sitemap, robots, OG image, 404
components/
  layout/         header, footer, mobile action bar, logo, theme, analytics
  home/           the 13 Home page sections, hero media, the sensor diagram
  ui/             Reveal, Button, Section, Photo, Chip, Footnotes,
                  BeforeAfter, icons
content/          services, FAQs, proof, footnotes — all typed
lib/              site facts (NAP), SEO, JSON-LD schema
public/           logo, llms.txt
scripts/          check-seo.mjs
```
