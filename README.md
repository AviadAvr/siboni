# siboni

Website for **יובל סיבוני**, a watercolour (אקוורל) artist: paintings, workshops and tattoos.
A static, Hebrew-first (RTL) Next.js site, deployed to GitHub Pages, with content managed in **Sanity**.

All texts and images are **temporary placeholders** (marked "זמני"). Contact details are intentionally empty until real ones are supplied.

## Architecture

```text
studio-siboni/ (sibling repo)      Sanity Studio: the client edits content here
        │  publish
        ▼
Sanity Content Lake                project 5bab8wu4, dataset "production" (public, read without a token)
        │  read at build time (GROQ)
        ▼
siboni/ (this repo)                Next.js static export, built by GitHub Actions
        │
        ▼
GitHub Pages                       static HTML/CSS/JS; images are served by Sanity's image CDN
```

- **Next.js 15, Pages Router, JavaScript.** `output: 'export'` writes plain static files to `out/`. No Node.js server at runtime: no API routes, Server Actions or webhooks.
- **Sanity**: content is fetched once, at build time, in each page's `getStaticProps` (`lib/queries.js`). The browser never talks to the Sanity API; only images are loaded from `cdn.sanity.io`.
- **Studio**: standalone, in the sibling repo `studio-siboni` (schemas, desk structure, seed script). It is not embedded in this app.
- **GitHub Pages** hosts `out/`. `.github/workflows/deploy.yml` builds and deploys on every push to `main`, on manual runs, and on a `repository_dispatch` event of type `sanity-publish`.

> **Publishing:** because the site is static, a change published in the Studio only appears after the next build. Until an automatic trigger is set up (see "Rebuild on publish" below), run the workflow by hand: GitHub → Actions → *Deploy to GitHub Pages* → *Run workflow*.

## Pages

| Route       | File               | Sanity documents                                   |
| ----------- | ------------------ | -------------------------------------------------- |
| `/`         | `pages/index.js`   | `homePage`, `artwork`s, `siteSettings`             |
| `/tattoos`  | `pages/tattoos.js` | `tattoosPage`                                      |
| `/gallery`  | `pages/gallery.js` | `galleryPage` + all `artwork`s                     |
| `/courses`  | `pages/courses.js` | `coursesPage`                                      |
| `/#contact` | (home page)        | title/intro in `homePage`, details in `siteSettings` |
| unknown     | `pages/404.js`     | redirects to the home page, with a visible fallback link |

Home page sections, in order: hero, about, **services** (`#services`, exactly three cards: סדנאות → `/courses`, קעקועים → `/tattoos`, ציורים → `/gallery`), gallery preview (artworks marked "Show on the home page", or the first three), **contact** (`#contact`).

## Directory structure

```text
pages/          one .js file per route, plus _app.js, _document.js and 404.js
components/     Layout, Header (nav + services dropdown + mobile menu), Footer, Logo, Seo,
                SectionHeading, ServiceCard, ArtworkCard, ArtworkGrid, Photo, ServicePage,
                ContactSection, ContactCta
lib/
  site.js         site URL, base path, asset() helper, list of services
  sanityConfig.js Sanity project ID, dataset, API version (public values)
  sanity.js       Sanity client; build time only (imported by queries.js)
  queries.js      GROQ queries (defineQuery) and fetch helpers for getStaticProps
  sanityImage.js  image URL builder for Sanity images (crop/hotspot aware); used in the browser
styles/globals.css  palette, typography, layout, RTL and responsive rules
scripts/
  generate-sitemap.js  writes out/sitemap.xml and out/robots.txt
  make-images.py       regenerates the temporary logo, favicons and OG image
public/
  brand/        logo-mark.svg, og-image.jpg (1200×630)
  favicon/      favicon.svg, favicon.ico, apple-touch-icon.png
  .nojekyll     stops GitHub Pages from ignoring _next/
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

All values are public; none are secrets. See `.env.example`.

| Variable                         | Purpose                                                                 | In CI                                        |
| -------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Origin for canonical / OG URLs and the sitemap                          | `actions/configure-pages` output `origin`    |
| `NEXT_PUBLIC_BASE_PATH`          | `/siboni` on the GitHub Pages project URL, empty on a custom domain     | `actions/configure-pages` output `base_path` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID`  | Sanity project (default `5bab8wu4` in `lib/sanityConfig.js`)            | default                                      |
| `NEXT_PUBLIC_SANITY_DATASET`     | Sanity dataset (default `production`)                                   | default                                      |

The dataset is **public**, so the build reads published content without a token. Never put a Sanity token in a `NEXT_PUBLIC_*` variable or in the repo. If the dataset is ever made private, read it with a token stored as a GitHub Actions secret and used only in `lib/sanity.js` at build time.

`NEXT_PUBLIC_BASE_PATH` is used by `next.config.js` (`basePath`) and by `asset()` in `lib/site.js`. Because CI reads both URL values from `configure-pages`, moving to a custom domain needs no code change.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000 (fetches content from Sanity on each request in dev)
npm run build   # static export to out/ + sitemap
npx serve out   # preview the export (with a base path, serve a parent folder containing out/ renamed to siboni/)
npm run images  # regenerate the temporary logo / favicons / OG image (Python + Pillow)
```

The Studio runs from the sibling repo:

```bash
cd ../studio-siboni
npm run dev     # http://localhost:3333
```

## GitHub Pages deployment: one-time setup

1. GitHub → repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. **Settings → Actions → General → Workflow permissions**: the default read permission is enough; the workflow requests `contents: read`, `pages: write`, `id-token: write` itself.
3. The `github-pages` environment is created on the first deployment; if it has branch protection rules, allow `main`.
4. Push to `main` (or run the workflow from the Actions tab).

No secrets are needed. The workflow: checkout → Node 22 → `actions/configure-pages` → `npm ci` → `npm run build` (`next build` static export with content from Sanity, then `sitemap.xml` + `robots.txt`) → upload `out/` → deploy.

### Rebuild on publish (not set up yet)

The workflow accepts `repository_dispatch` with `event_type: sanity-publish`. A Sanity webhook or Sanity Function can call `POST https://api.github.com/repos/AviadAvr/siboni/dispatches` with a fine-grained GitHub token (Contents: read & write on this repo only) whenever a document is published. Keep that token in Sanity's secret store, never in either repo.

## SEO

- `components/Seo.js`: per-page Hebrew title and description, canonical URL, Open Graph / Twitter tags with `/brand/og-image.jpg` (1200×630).
- `scripts/generate-sitemap.js` runs after every build and writes `out/sitemap.xml` with exactly `/`, `/tattoos/`, `/gallery/`, `/courses/` (no 404, no anchors). It fails the build if one of them was not exported. `robots.txt` is also written, but search engines only read it at a domain root, so it only takes effect on a custom domain; until then submit the sitemap URL in Google Search Console.

## 404

GitHub Pages serves `404.html` for every unknown path. `pages/404.js` calls `window.location.replace()` to the home page (base path included). The page also shows "הדף לא נמצא" and a "לדף הבית" link, in case JavaScript doesn't run. The redirect is skipped if the current path already is the home page, to avoid a loop.

## Future commerce (not implemented)

The gallery is informational only: no cart, checkout, stock or payments. Planned direction:

- **Supabase**: products, availability/stock, orders, customer and subscription references.
- **Cloudflare R2**: artwork images and protected digital downloads.
- **Grow**: payment processing (confirm API, webhooks, recurring billing and terms first).
- **Cloudflare Workers** (or another serverless backend): create/verify payment sessions, receive and validate Grow webhooks, update orders and stock atomically, issue time-limited download links.

How the current code prepares for it:

- Artwork data has a product-like shape (`title`, `description`, `details`, `price`, `image` with `alt`) and is rendered by `ArtworkGrid` / `ArtworkCard`. Moving products to Supabase means changing the data loading in `pages/gallery.js` / `lib/queries.js`, not the components.
- `asset()` passes absolute URLs through unchanged, so non-Sanity images (e.g. R2) also work.

Rules for that phase: never treat a browser redirect as proof of payment; verify payment status server-side and via authenticated webhooks; update stock atomically to avoid selling a unique painting twice; keep all payment/service keys on the server; keep digital originals in private storage; never store card details. All of this needs a server runtime, so it cannot run on GitHub Pages alone.
