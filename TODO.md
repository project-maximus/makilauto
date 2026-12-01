# TODO — facts still to confirm

Every item below appears on the site as `[TBC]`, as a "to confirm" chip, or as a
deliberately empty section. Nothing in this list has been guessed or filled in
with a plausible-looking value. The file is organised by who has to answer.

Where a row says a file, that is the only place the value needs changing — the
components read it from there.

---

## A. Blocks launch — the client has to answer these

### A1. Name, address and phone

| # | Item | Where it appears | Notes |
|---|---|---|---|
| 1 | **Unit number: 10 or 14?** | `lib/site.ts` → `address.unit`; footer; `public/llms.txt`; `AutoRepair` schema; home footnote 6 | Public listings disagree. Everything else is consistent, so this is the single blocker for NAP consistency. |
| 2 | **Primary phone** | `lib/site.ts` → `phone.primaryDisplay` / `primaryHref` | 416 618 5963 is used throughout. Confirm it is the line that is answered. |
| 3 | **Second line 647 923 4536** | `lib/site.ts` → `phone.secondaryDisplay` | Currently carries a `[TBC]` suffix and is not shown on the page. Either confirm and place it, or delete it. |
| 4 | **Public email address** | `lib/site.ts` → `email` (currently `null`); footer shows "Email address to be confirmed" | Needed before the estimate form can send anywhere. |
| 5 | **Opening hours** | `lib/site.ts` → `hours`; header open-indicator; hero tag "Open till 7"; trust row; footer; schema; footnote 1 | Taken from a third-party directory, not from the shop. The "Open till 7" claim in the hero rests on this. |
| 6 | **Geo coordinates** | `lib/site.ts` → `geo` (`confirmed: false`) | Omitted from the schema until confirmed, because they depend on the unit number. |
| 7 | **Google Business Profile URL, Facebook, Instagram** | `lib/site.ts` → `sameAs` (empty array) | Omitted from the schema while empty. |

### A2. Proof

| # | Item | Where it appears | Notes |
|---|---|---|---|
| 8 | **Google rating and review count** | `lib/site.ts` → `rating` (`null`); trust row shows "Rating to confirm"; footnote 3 | No `aggregateRating` is emitted in the schema until this is real. |
| 9 | **Real reviews** | `content/proof.ts` → `reviews` (empty array) | The section renders a plain explanation instead of invented quotes. Needs name, source and date for each. |
| 10 | **Owner name, role, photo and a statement in their own words** | `components/home/Story.tsx` — visible `[TBC]` paragraph | The section is written around a named person. Until then it names nobody. |
| 11 | **Credentials — all six** | `content/proof.ts` → `credentials`, every one `status: "tbc"` | Inspection station licence, technician trade certificates, calibration equipment make, alignment equipment make, high-voltage training, refinish system. Each needs issuer and certificate/licence number. Cards show a "To confirm" chip until then. |

### A3. Prices and durations

| # | Item | Where it appears | Notes |
|---|---|---|---|
| 12 | **From-prices for every fixed job** | `content/services.ts` → `fromPrice`, currently `null` on all 14 services | Safety inspection, wheel alignment, tire change and calibration are the four that matter most. Footnote 5 says no prices are published yet. |
| 13 | **Typical durations** | `content/services.ts` → `duration`, currently `null` on all 14 | |
| 14 | **Safety inspection price and duration** | FAQ `safety-cost` | The answer currently states the fee is charged whether the vehicle passes or fails — confirm that is true. |
| 15 | **Brake from-price** | FAQ `brake-cost` | |
| 16 | **Payment methods, and whether a deposit is taken on parts** | FAQ `payment` | |

### A4. Scope of work

| # | Item | Where it appears | Notes |
|---|---|---|---|
| 17 | **Structural / rebuilt-vehicle inspections — licensed or not?** | `content/services.ts` → `structural-inspection` (every field `[TBC]`); FAQ `structural-scope`; sitemap | If the shop does not do these, delete the service and remove it from the Mechanical hub. |
| 18 | **Towing: offered, partnered, or neither?** | FAQ `towing` | Matters most to the accident visitor, who is the primary audience. |
| 19 | **Courtesy car or rental help?** | FAQ `rental` | |
| 20 | **Named insurers worked with directly** | FAQ `which-insurers`; `/collision/insurance-claims` | Only name an insurer if there is a real arrangement. |
| 21 | **High-voltage training and equipment held** | FAQ `ev-warranty`; credential `hv-training` | The EV claim is currently unsupported. |
| 22 | **Hybrid/EV scope: battery and charging system work?** | `content/services.ts` → `hybrid-and-ev-service.included` carries `[TBC: scope]` | |
| 23 | **Emissions testing — does the shop still offer anything?** | FAQ `emissions` | The answer correctly states Ontario ended Drive Clean for passenger vehicles in 2019. Confirm the shop does not still advertise it. |
| 24 | **Calibration: makes and camera systems covered** | Calibration pages (not yet built); `public/llms.txt` | Needed as a table on `/calibration/adas-camera-calibration`. The trade audience will not enquire without it. |
| 25 | **Trade turnaround time** | `content/services.ts` → `for-body-shops-and-glass-installers` step 2 carries `[TBC: turnaround]` | |

### A5. Photography

| # | Item | Where it appears | Notes |
|---|---|---|---|
| 26 | **12 shop photographs** | `content/proof.ts` → `shopPhotos` | Each entry already says what the shot should show. Replace the `Photo` placeholder with `next/image`. Footnote 8 declares them as placeholders. |
| 27 | **3 before-and-after pairs, same angle and light** | `content/proof.ts` → `workPairs` | Also needs make, model, year and what was done for each (`detail` field). |
| 28 | **Hero photograph, and footage if there is any** | `public/media/hero.jpg` and `public/media/hero.mp4` — neither exists yet | **Drop the files in and they appear; no code change.** `components/home/HeroMedia.tsx` picks them up at build time. Until then the hero shows a labelled grey frame. Footage: slow pan across the shop floor, 8–12 seconds, no music. This is the page's LCP element, so the still should be at least 2000px wide. |
| 29 | **Owner portrait** | `components/home/Story.tsx` | |

---

## B. Needed from us, not the client

| # | Item | Where | Notes |
|---|---|---|---|
| 30 | **Light-on-dark logo lockup** | `components/layout/Logo.tsx` | The supplied file has black text in it, so in dark mode it currently sits on a white plate. That works, but a proper reversed lockup would be better. The file is never recoloured in code. |
| 31 | **Real old-site URLs for the 301s** | `next.config.ts` → `redirects()` | The nine redirects there are informed guesses. Pull the actual URL list from Search Console or the old site's sitemap before cutover. |
| 32 | **Estimate form destination** | Not yet built | Email, or a CRM endpoint. Never collect card numbers. |
| 33 | **Analytics IDs** | `.env.local` — see README | GA4, GTM, Clarity, Search Console verification. Nothing loads until they are set. |
| 34 | **Production site URL** | `NEXT_PUBLIC_SITE_URL` | Defaults to `https://www.makilauto.com`. Canonicals, sitemap and OG URLs all read from it. |
| 35 | **Open Graph image once photography lands** | `app/opengraph-image.tsx` | Currently type-only, in brand tokens. Fine to ship; better with a real photo. |

---

## C. Decisions already taken, recorded here so they are not re-litigated

- **Accent colour `#784421`** was sampled from the supplied logo (`looo.png`),
  which is 126,847 pixels of that brown — the dominant colour in the mark. It
  gives 7.9:1 against white, so white button text passes AA comfortably. The
  black in the logo stays inside the logo and is not used as a second accent.
- **Dark mode accent is `#C9854B`**, the same hue lightened, because `#784421`
  only reaches 2.1:1 on the dark surface and would fail as text or as a button.
- **No rating, price, review, certificate, insurer or person is published**
  anywhere on the site until the client confirms it. Where a section needs one,
  it says what is missing instead of filling the gap.
- **There is no light/dark switch.** Both themes are designed; the visitor's
  system setting chooses, which is what the brief asked for ("light and dark
  mode both") without adding a control nobody asked for.
- **Footnote markers** (the small superscript numbers) are below 44px. They are
  inline inside a sentence, which WCAG 2.5.8 exempts. Every other interactive
  target on the page is at least 44px tall, or 24×24 for the footnote
  back-links.
