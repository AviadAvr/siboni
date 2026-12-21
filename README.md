# siboni

Website for **יובל סיבוני**, a watercolour (אקוורל) artist: paintings, workshops and tattoos.
A Hebrew-first (RTL) Next.js site on **Cloudflare Workers** (via OpenNext), with content managed in **Sanity**.

All texts and images are **temporary placeholders** (marked "זמני"). Contact details are intentionally empty until real ones are supplied.

## Architecture

```text
studio-siboni/ (sibling repo)      Sanity Studio: the client edits content here
        │  publish ──► webhook ──► POST /api/revalidate (signed)
        ▼
Sanity Content Lake                project 5bab8wu4, dataset "production" (public, read without a token)
        │  read server-side (GROQ) at build time and on every page regeneration
        ▼
siboni/ (this repo)                Next.js 15, built with @opennextjs/cloudflare
        │
        ▼
Cloudflare Worker "siboni"         pages cached in R2 (ISR); images are served by Sanity's image CDN
```

- **Next.js 15, Pages Router, JavaScript**, running on a Cloudflare Worker through OpenNext (`open-next.config.ts`, `wrangler.jsonc`). API routes and server-side code are available.
- **Sanity**: content is fetched in each page's `getStaticProps` (`lib/queries.js`). Pages are pre-rendered at build time and then regenerated with **ISR**, so published content appears **without a redeploy**:
  - **On demand:** a Sanity webhook calls `/api/revalidate/` on publish; the route regenerates the pages that show that document type (`lib/revalidate.js`). Updates appear within seconds.
  - **Fallback:** every page also sets `revalidate: 3600`, so a missed webhook is corrected within an hour.
  - The browser never talks to the Sanity API; only images are loaded from `cdn.sanity.io`.
- **Cache**: regenerated pages are stored in the R2 bucket `siboni-cache`; time-based regeneration goes through a Durable Object queue. The Pages Router needs no tag cache.
- **Studio**: standalone, in the sibling repo `studio-siboni` (schemas, desk structure, seed script). It is not embedded in this app.

> **Redeploy only for code changes.** Content edits (texts, images, artworks) go live through the webhook. New pages, new fields used by the site, or design changes need a commit and a deploy.

## Pages

| Route       | File               | Sanity documents                                   |
| ----------- | ------------------ | -------------------------------------------------- |
| `/`         | `pages/index.js`   | `homePage`, `artwork`s, `siteSettings`             |
| `/tattoos`  | `pages/tattoos.js` | `tattoosPage`                                      |
| `/gallery`  | `pages/gallery.js` | `galleryPage` + all `artwork`s                     |
| `/courses`  | `pages/courses.js` | `coursesPage`                                      |
| `/#contact` | (home page)        | title/intro in `homePage`, details in `siteSettings` |
| unknown     | `pages/404.js`     | redirects to the home page, with a visible fallback link |
| `/sitemap.xml`, `/robots.txt` | `pages/sitemap.xml.js`, `pages/robots.txt.js` | none (rendered per request) |
| `POST /api/revalidate/` | `pages/api/revalidate.js` | Sanity publish webhook (see below) |

Home page sections, in order: hero, about, **services** (`#services`, exactly three cards: סדנאות → `/courses`, קעקועים → `/tattoos`, ציורים → `/gallery`), gallery preview (artworks marked "Show on the home page", or the first three), **contact** (`#contact`).

## Directory structure

```text
pages/          one .js file per route, plus _app.js, _document.js, 404.js, sitemap/robots and api/
components/     Layout, Header (nav + services dropdown + mobile menu), Footer, Logo, Seo,
                SectionHeading, ServiceCard, ArtworkCard, ArtworkGrid, Photo, ServicePage,
                ContactSection, ContactCta
lib/
  site.js         site URL, base path, asset() helper, list of services
  sanityConfig.js Sanity project ID, dataset, API version (public values)
  sanity.js       Sanity client; server only (imported by queries.js)
  queries.js      GROQ queries (defineQuery) and fetch helpers for getStaticProps
  revalidate.js   public paths, document type → pages map, res.revalidate helper
  sanityImage.js  image URL builder for Sanity images (crop/hotspot aware); used in the browser
styles/globals.css  palette, typography, layout, RTL and responsive rules
scripts/
  make-images.py       regenerates the temporary logo, favicons and OG image
public/
  brand/        logo-mark.svg, og-image.jpg (1200×630)
  favicon/      favicon.svg, favicon.ico, apple-touch-icon.png
  _headers      long-lived cache headers for /_next/static/* (Cloudflare static assets)
open-next.config.ts  OpenNext cache setup (R2 incremental cache + Durable Object queue)
wrangler.jsonc       Worker name, bindings (R2, Durable Object, self reference)
```

Keep `lib/sanity.js` / `lib/queries.js` out of components: they are only imported from `getStaticProps` in `pages/`, which Next.js strips from the browser bundle.

## Content model (in `studio-siboni/schemaTypes`)

Labels in the Studio are English; content values are Hebrew.

- **Singletons** (one document each, fixed ID, can't be created/deleted): `siteSettings` (name, tagline, default description, contact details), `homePage`, `tattoosPage`, `coursesPage`, `galleryPage`.
- **`artwork`** documents: title, image, description, details, indicative price, "show on the home page", order. The client can add and delete artworks.
- Images use the `imageWithAlt` type (hotspot/crop + required description). The site requests resized, cropped versions from Sanity's CDN with `auto=format`.

## Design

Inspired by the layout of the `shamap` site (sticky header with a split services link/dropdown, centred section headings, card grid, alternating text/photo rows, contact band), with its own identity:

- **Palette** (CSS variables at the top of `styles/globals.css`): paper `#FFF9F3`, peach `#F6D6C8`, terracotta `#D98262` (a darker `#B5603F` is used for text/buttons for contrast), brown text `#46352F`, sage `#A8B59A`, dark green `#526B55`.
- **Fonts** (Google Fonts, loaded in `_document.js`): *Frank Ruhl Libre* for headings, *Rubik* for body text. Both support Hebrew.
- **Images**: every slot goes through `components/Photo.js`, with a fixed aspect ratio (no layout shift). An empty Sanity image field shows a dashed placeholder labelled with its description.
- The placeholder images (in Sanity, seeded from `studio-siboni/seed/images`) and the branding images (`scripts/make-images.py`) are abstract "watercolour wash" images. They are not artwork by Yuval and their alt texts say "תמונה זמנית".

## Hebrew / RTL

- `<html lang="he" dir="rtl">` in `pages/_document.js`; `body` is `direction: rtl`.
- Layout uses logical properties (`margin-inline`, `inset-inline-start`, `padding-inline-end`, …).
- Phone numbers and emails are rendered with `dir="ltr"`.
- Only the directional "←" arrow on the service cards points in the reading direction; the dropdown chevron is not mirrored.
- Studio labels are English; the content values are Hebrew.

## Navigation

`components/Header.js`: בית, **שירותים**, גלריה, סדנאות, קעקועים, יצירת קשר.

"שירותים" has two separate targets: the text is a link to `/#services`; the chevron next to it is a button (`aria-expanded`) that opens the dropdown with סדנאות / קעקועים / ציורים. On desktop the dropdown also opens on hover. Escape or a click outside closes it. Below 960px the menu becomes a toggle (hamburger) panel and the services list opens inline.


## Configuration and environment variables

See `.env.example`.

| Variable                         | Purpose                                                                 | Where to set it                              |
| -------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Origin for canonical / OG URLs and the sitemap (e.g. `https://example.com`) | Cloudflare build variable (optional; the sitemap falls back to the request host) |
| `NEXT_PUBLIC_BASE_PATH`          | URL prefix; leave empty on Cloudflare (site at the domain root)         | not needed                                   |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project (default `5bab8wu4` in `lib/sanityConfig.js`)            | default                                      |
| `NEXT_PUBLIC_SANITY_DATASET`     | Sanity dataset (default `production`)                                   | default                                      |
| `SANITY_REVALIDATE_SECRET`       | **Secret.** Verifies the signature of the Sanity webhook                | Worker secret: `npx wrangler secret put SANITY_REVALIDATE_SECRET` |

`NEXT_PUBLIC_*` values are inlined at build time, so set them as **build variables**; secrets are read at runtime, so set them as **Worker secrets** (Workers → siboni → Settings → Variables and Secrets, or `wrangler secret put`). Never put a secret in a `NEXT_PUBLIC_*` variable or in the repo.

The dataset is **public**, so the site reads published content without a token. If the dataset is ever made private, or the site starts writing to Sanity (see "Future webshop"), use a token stored as a Worker secret and used only in server code (`lib/sanity.js`, API routes).

## Local development

```bash
npm install
npm run dev      # http://localhost:3000 (fetches content from Sanity on each request in dev)
npm run preview  # OpenNext build + run the Worker locally with Wrangler
npm run images   # regenerate the temporary logo / favicons / OG image (Python + Pillow)
```

The Studio runs from the sibling repo:

```bash
cd ../studio-siboni
npm run dev      # http://localhost:3333
npm run deploy   # host the Studio at <name>.sanity.studio
```

## Cloudflare deployment

Workers Builds (Cloudflare dashboard → Workers → siboni → Settings → Build), connected to `AviadAvr/siboni`:

- **Build command:** empty
- **Deploy command:** `npm run deploy` (`opennextjs-cloudflare build && opennextjs-cloudflare deploy`)
- **Root directory:** `/`

### One-time setup

1. Create the R2 bucket for the page cache: `npx wrangler r2 bucket create siboni-cache`. The Durable Object queue is created by the first deploy (migration `v1` in `wrangler.jsonc`).
2. Generate a random secret (e.g. `openssl rand -hex 32`) and store it on the Worker: `npx wrangler secret put SANITY_REVALIDATE_SECRET`.
3. In Sanity (sanity.io/manage → project 5bab8wu4 → API → Webhooks), create a webhook:
   - **URL:** `https://<site domain>/api/revalidate/`
   - **Dataset:** `production`; **Trigger on:** create, update, delete
   - **Filter:** `_type in ["siteSettings", "homePage", "tattoosPage", "coursesPage", "galleryPage", "artwork"]`
   - **Projection:** `{_id, _type}`
   - **HTTP method:** POST; **Secret:** the same value as `SANITY_REVALIDATE_SECRET`
   - Drafts: off (only published changes should refresh the site)
4. Publish a change in the Studio and check the webhook's attempt log in Sanity: a `200` response lists the regenerated paths.

When a document type is added to the site, add it to `PATHS_BY_TYPE` in `lib/revalidate.js` and to the webhook filter.

## SEO

- `components/Seo.js`: per-page Hebrew title and description, canonical URL, Open Graph / Twitter tags with `/brand/og-image.jpg` (1200×630). Canonical and OG URLs need `NEXT_PUBLIC_SITE_URL`.
- `/sitemap.xml` lists exactly `PUBLIC_PATHS` from `lib/revalidate.js` (`/`, `/tattoos/`, `/gallery/`, `/courses/`). `/robots.txt` allows everything and points to the sitemap. Both use `NEXT_PUBLIC_SITE_URL`, or the request host when it is not set.

## 404

`pages/404.js` is shown for every unknown path. It calls `window.location.replace()` to the home page (base path included). The page also shows "הדף לא נמצא" and a "לדף הבית" link, in case JavaScript doesn't run. The redirect is skipped if the current path already is the home page, to avoid a loop.

## Future webshop (not implemented)

Planned: small-scale sales of unique artworks. A visitor buys an artwork; after payment the artwork document in Sanity gets a "sold" status and the site greys it out or hides it.

How the current setup prepares for it:

- **Server runtime:** the site runs on a Worker, so API routes can create checkout sessions, receive payment webhooks and write to Sanity.
- **No redeploy on change:** after the payment webhook marks an artwork as sold, the same route calls `revalidatePaths(res, pathsForType('artwork'))` from `lib/revalidate.js`, so `/` and `/gallery/` update immediately. The Sanity webhook would also fire on that change, which is harmless.
- **Data shape:** artworks already have `title`, `description`, `details`, `price`, `image` (`ArtworkGrid` / `ArtworkCard`).

Still to add:

- A `status` field on `artwork` in `studio-siboni` (`available` / `reserved` / `sold`), read in `ARTWORKS_QUERY` and shown by `ArtworkCard`.
- A payment provider (Grow was considered; Stripe also works on Workers) and API routes for checkout and its webhook.
- A Sanity **write token** with the Editor role, stored as a Worker secret (e.g. `SANITY_WRITE_TOKEN`) and used only in a separate server-side client.
- A live availability check at checkout (read the artwork with `useCdn: false`, or use a server-rendered route), since a cached page can be a few seconds old.

Rules for that phase: never treat a browser redirect as proof of payment; mark an artwork sold only from the verified payment webhook; use Sanity's `ifRevisionId` (or a transaction) when reserving/marking sold, so a unique painting can't be sold twice; keep all payment and Sanity write keys in Worker secrets; never store card details.