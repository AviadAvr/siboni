# Siboni Website --- Project Instructions

## 1. Project purpose

Build a simple, elegant, Hebrew-first website for **יובל סיבוני**, an
artist specializing in watercolor paintings.

The website should introduce her work and services, make it easy for
visitors to contact her, and provide a foundation for selling artwork
online in a later phase.

The initial priority is the **backbone, page structure, responsive
layout, navigation, and client-friendly content editing**. Do not spend
time building a complete e-commerce system yet. Use realistic temporary
Hebrew copy and image placeholders that can be replaced later.

## 2. Repositories and reference material

-   Main project repository: `C:\Git Repos\siboni`
-   Visual reference repository: `C:\Git Repos\shamap`

Before implementing the design, inspect the `shamap` repository and
identify its: - Overall page composition and layout patterns. -
Typography and font pairing. - Header, navigation, footer, spacing, and
responsive behaviour. - Use of cards, image/text sections, and other
reusable components. - General visual tone and interaction patterns.

Use `shamap` as **inspiration, not as a template to copy verbatim**.
Reuse general layout ideas and good design decisions, but create a
distinct visual identity for יובל סיבוני. Do not copy its branding,
text, images, or exact colour palette.

Keep the implementation straightforward and maintainable. Avoid
unnecessary dependencies and abstractions.

## 3. Architecture and deployment

### Initial architecture

The initial website is a static Next.js site deployed to GitHub Pages.

  -----------------------------------------------------------------------
  Component                           Initial responsibility
  ----------------------------------- -----------------------------------
  GitHub                              Source code, version control,
                                      collaboration, and deployment
                                      workflow

  Next.js                             Website pages, shared components,
                                      navigation, and static generation

  TinaCMS 3.12 or later               Client-facing visual content
                                      management

  GitHub Pages                        Static website hosting

  GitHub Actions                      Build and deploy the site when
                                      changes are pushed
  -----------------------------------------------------------------------

Use Next.js with JavaScript (`.js` / `.jsx`), not TypeScript, unless the
existing repository already has a compelling reason to use TypeScript.

### Static hosting requirements

Configure Next.js for static export (`output: 'export'`) and ensure the
result can be hosted by GitHub Pages. Do not rely on a Next.js Node.js
server at runtime.

The GitHub Pages deployment should: 1. Install dependencies. 2. Run the
TinaCMS build/content-generation steps required by the chosen TinaCMS
setup. 3. Build and statically export the Next.js site. 4. Generate
`sitemap.xml` as part of the deployment build. 5. Deploy the exported
static output to GitHub Pages.

Account for GitHub Pages project-site paths. The repository is named
`siboni`, so the initial project URL may be under `/siboni/`. Configure
the base path and asset paths so local development, GitHub Pages
deployment, and a future custom domain can all work correctly. Do not
hardcode the GitHub Pages URL throughout the codebase.

Use environment variables or a single site-configuration module for: -
Canonical site URL. - Base path, if required for the GitHub Pages
project URL. - Production/development settings.

Document the exact GitHub repository settings and required GitHub
Actions permissions in the README.

### Important limitations and future migration

A static GitHub Pages site cannot execute server-side Next.js code, API
routes, Server Actions, or payment webhooks. Do not implement features
that depend on a server runtime and assume they will work on GitHub
Pages.

The future commerce architecture may use: - **Supabase** --- PostgreSQL
database and authentication. - **Cloudflare R2** --- artwork files and
digital downloads. - **Grow** --- Israeli payment processing, subject to
confirming its API, webhook, and recurring-payment capabilities. -
**Cloudflare Workers or another serverless/backend service** --- secure
server-side operations, payment initiation where required, and
payment-provider webhook handling.

The future architecture is therefore conceptually:

``` text
GitHub
  └── Source code and GitHub Actions

GitHub Pages (initial hosting)
  └── Static Next.js website

TinaCMS
  └── Client content editing and publishing

Future commerce services
  ├── Supabase: products, orders, inventory, customer/subscription references
  ├── Cloudflare R2: artwork images and downloadable files
  ├── Grow: payment processing
  └── Cloudflare Workers (or equivalent): secure backend and webhooks
```

Keep the initial implementation decoupled from these future services. Do
not add Supabase, R2, or Grow integration merely as placeholders.
Instead, structure the code so that these services can be added later
without rebuilding the entire site.

Never put payment-provider secret keys, Supabase service-role keys, or
other privileged credentials in client-side JavaScript or public
environment variables.

## 4. Framework and code organization

Use the Next.js **Pages Router** so each page can have its own `.js`
file, as requested.

Suggested structure (adapt as needed after inspecting the existing
repository):

``` text
siboni/
├── components/
│   ├── Header.js
│   ├── Footer.js
│   ├── Navigation.js
│   ├── ServiceCard.js
│   ├── SectionHeading.js
│   └── ...
├── pages/
│   ├── _app.js
│   ├── _document.js
│   ├── index.js
│   ├── tattoos.js
│   ├── gallery.js
│   ├── courses.js
│   ├── 404.js
│   └── admin/
│       └── ...
├── public/
│   ├── images/
│   ├── logo/
│   ├── favicon/
│   ├── opengraph/
│   └── ...
├── styles/
│   ├── globals.css
│   └── ...
├── content/
│   ├── pages/
│   └── ...
├── tina/
│   └── config.js
├── scripts/
│   └── generate-sitemap.js
├── .github/
│   └── workflows/
│       └── deploy.yml
├── next.config.js
├── package.json
├── README.md
└── instructions.md
```

Each route/page should have its own page file. Shared visual elements
should live in reusable components rather than being duplicated across
pages.

Do not create a separate `/contact` page for now. The contact section
lives at the bottom of the home page and should have a stable anchor
such as `#contact`.

## 5. Design direction and visual identity

### Overall feel

Create a warm, artistic, contemporary website that feels personal and
handmade without looking cluttered. It should suit a watercolor artist
and showcase artwork prominently.

Use the `shamap` repository as a reference for general layout,
typography, spacing, and structure, but create a different colour
scheme.

### Colour palette

Use an orange-peach and green palette. Suggested starting tokens (adjust
after reviewing the reference project):

-   Warm off-white / paper background: `#FFF9F3`
-   Soft peach: `#F6D6C8`
-   Muted terracotta / orange: `#D98262`
-   Deep warm brown for text: `#46352F`
-   Muted sage: `#A8B59A`
-   Dark green for accents: `#526B55`

Use colours consistently through CSS variables. Maintain good text
contrast and avoid using every accent colour at equal strength. The
artwork should remain the visual focus.

### Typography

-   Choose Hebrew-friendly fonts with good readability and an artistic
    but restrained character.
-   Use a clear hierarchy between headings, body text, navigation, and
    captions.
-   Prefer a Hebrew-capable font available through a reliable web font
    provider or bundled locally.
-   Check punctuation, numerals, mixed Hebrew/English text, and line
    wrapping in RTL mode.

### Layout and responsive behaviour

-   Design mobile-first and verify the site at phone, tablet, and
    desktop widths.
-   Use generous whitespace and clear section spacing.
-   Use a consistent content width and alignment system.
-   Avoid overly complex animations. Subtle hover and transition effects
    are sufficient.
-   Ensure all navigation and dropdown controls work with keyboard and
    touch, not only mouse hover.

## 6. Hebrew and right-to-left requirements

The website's primary language is Hebrew.

-   Set the document language to Hebrew (`lang="he"`) and direction to
    RTL (`dir="rtl"`).
-   Apply RTL direction at the document/root level, not only to
    individual text elements.
-   Use logical CSS properties (`margin-inline-start`,
    `padding-inline-end`, `inset-inline-start`, etc.) instead of
    hardcoded left/right properties wherever possible.
-   Ensure navigation, dropdowns, cards, forms, breadcrumbs, and footer
    layout behave correctly in RTL.
-   Check icons and directional arrows; mirror only those whose meaning
    is directional.
-   Keep URLs and technical identifiers in their natural LTR direction
    where appropriate.
-   Use Hebrew placeholder copy throughout the visible site.
-   TinaCMS collection names and field labels should be in English
    because the TinaCMS interface does not support Hebrew adequately.
    The website content itself remains Hebrew.

## 7. Pages and routes

Implement the following routes:

  -----------------------------------------------------------------------
  Route                   Hebrew label            Purpose
  ----------------------- ----------------------- -----------------------
  `/`                     בית                     Home page and
                                                  introduction

  `/tattoos`               קעקועים                 Tattoo service
                                                  information and
                                                  request/contact call to
                                                  action

  `/gallery`              גלריה                   Artwork gallery;
                                                  initially mostly
                                                  placeholders

  `/courses`              סדנאות                  Workshops and courses
                                                  offered on demand

  `/#contact`             יצירת קשר               Contact section at the
                                                  bottom of the home page

  `/admin`                Admin                   TinaCMS editing
                                                  interface
  -----------------------------------------------------------------------


### Home page (`pages/index.js`)

Build the home page with these sections:

1.  **Hero**
    -   Introduce יובל סיבוני as a watercolor artist.
    -   Include a concise Hebrew headline and short introductory
        paragraph.
    -   Include a prominent call to action leading to the gallery or
        contact section.
    -   Use a large temporary artwork/portrait placeholder.
2.  **About**
    -   A short introduction to Yuval and her artistic practice.
    -   Use temporary Hebrew copy that can be edited in TinaCMS.
3.  **Services**
    -   This section must contain exactly three prominent service cards:
        1.  סדנאות --- workshops and courses by demand; link to
            `/courses`.
        2.  קעקועים --- tattoos on request; link to `/tattoos`.
        3.  ציורים --- existing paintings and commissioned artwork; link
            to `/gallery`.
    -   Each card should have an image placeholder, short Hebrew
        description, and clear link.
    -   Give the section a stable anchor ID, such as `services`.
4.  **Selected artwork / gallery preview**
    -   A small preview of artwork with a link to `/gallery`.
    -   Use placeholders for now.
5.  **Contact section**
    -   Place at the bottom of the home page.
    -   Give it the anchor ID `contact`.
    -   Include editable contact details/placeholders and a simple
        contact call to action.
    -   Do not invent real phone numbers, email addresses, or social
        media accounts. Use clearly marked placeholders until supplied.

### Tattoos page (`pages/tattoos.js`)

-   Explain that tattoos are available by request.
-   Use temporary Hebrew copy.
-   Include image placeholders for tattoo-related examples or artwork.
-   Include a clear CTA linking to `/#contact`.
-   Do not imply that a booking or payment system exists yet.

### Gallery page (`pages/gallery.js`)

-   This page will eventually become the main shopping area for physical
    paintings.
-   For now, create a clean gallery layout with a small number of
    placeholder artwork cards.
-   Each card may include placeholder title, short description, and
    optional indicative price, clearly treated as temporary content.
-   Do not implement cart, checkout, inventory, or payment processing
    yet.
-   Structure the gallery components so products can later be populated
    from Supabase without redesigning the page.
-   Keep the initial gallery intentionally simple and somewhat empty.

### Courses page (`pages/courses.js`)

-   Explain that workshops and courses are offered by request / demand.
-   Include temporary Hebrew copy and image placeholders.
-   Add a CTA to `/#contact`.
-   Do not implement booking or payment functionality yet.

## 8. Navigation

Create a shared responsive header/navigation component.

Required navigation items: - בית --- `/` - שירותים --- links to
`/#services` and also opens a dropdown - גלריה --- `/gallery` - סדנאות
--- `/courses` - קעקועים --- `/tattoos` - יצירת קשר --- `/#contact`

The **שירותים** navigation item must have two behaviours: - Clicking the
main item navigates to the services section on the home page
(`/#services`). - A separate dropdown affordance opens a dropdown
containing links to the three services: סדנאות, קעקועים, ציורים.

Do not make the entire Services item only a dropdown trigger, because
its main click target must navigate to the home-page section.

On mobile, provide an accessible menu and dropdown interaction. Ensure
the menu can be operated with keyboard and touch.

## 9. TinaCMS content management

Use **TinaCMS version 3.12 or later**. Pin or constrain the dependency
so the project does not accidentally install an older major/minor
version. Check the current compatible TinaCMS packages and Next.js
integration before implementation.

The client must be able to edit content visually and intuitively: -
Select text boxes directly on the page and edit their text. - Select
photos/images directly and replace them. - Edit page headings,
paragraphs, button labels, and links. - Manage gallery entries and their
images. - Edit the three service cards. - Edit contact details and other
basic site content.

Do not build an editor that requires the client to edit raw Markdown,
JSON, or code.

### TinaCMS configuration principles

-   The TinaCMS admin route must be `/admin`.
-   TinaCMS collection names, field names, and UI labels should be in
    English.
-   The content values displayed on the public website should be Hebrew.
-   Use Tina's visual editing capabilities (including click-to-edit /
    visual selection where supported by the selected integration) for
    text and images.
-   Configure image fields with a usable media picker so the client can
    select/upload replacement images.
-   Use structured collections for pages, services, and gallery items
    rather than one giant unstructured document.
-   Ensure the editing experience works in the actual deployed
    environment, not only on a developer's localhost.

### Hosted editing and publishing

A static website can be edited through TinaCMS, but the deployed editor
needs a supported hosted authentication/content workflow. Do not assume
that local TinaCMS mode is sufficient for the client to edit the live
website.

Before implementation, verify the current TinaCMS 3.12+ deployment
requirements, including: - Whether Tina Cloud is required for the
intended hosted editing workflow. - GitHub repository connection and
permissions. - Authentication and user invitation process for the
client. - How edits are committed/published and trigger a GitHub Pages
rebuild. - Image upload/media storage configuration. - Visual editing
support and limitations with the chosen Next.js router and static export
setup.

Document any required Tina Cloud account, environment variables,
repository permissions, and setup steps in the README. Do not store
credentials in the repository.

If a requested visual editing feature is not supported by the chosen
static deployment arrangement, explain the limitation and implement the
closest supported TinaCMS workflow rather than pretending it works.

## 10. Images and temporary branding assets

Create temporary assets so the website has a coherent visual identity
from the beginning. They must be easy to replace later.

Create: - A temporary text-based or simple illustrative logo for יובל
סיבוני. - A favicon set. - An Open Graph / social sharing image (at
least 1200 × 630). - Placeholder images for the hero, about section,
service cards, and gallery items.

Use original generated artwork or neutral placeholders. Do not use
copyrighted artwork or images scraped from other artists. Do not present
placeholder artwork as actual work by יובל סיבוני.

Keep asset paths centralized and descriptive. Add meaningful Hebrew alt
text or clearly marked editable placeholder alt text. Optimize images
for the web and avoid shipping unnecessarily large files.

## 11. SEO and metadata

-   Add page-specific Hebrew titles and descriptions.
-   Add Open Graph metadata and use the temporary Open Graph image.
-   Add appropriate canonical URLs based on a configurable site URL.
-   Use semantic HTML and a sensible heading hierarchy.
-   Add meaningful alt text to content images.
-   Generate `sitemap.xml` automatically during each production
    deployment/build.

### Sitemap generation

Because the site is statically hosted, the sitemap should be **generated
at build/deployment time**, not served dynamically by a running server.

Generate `sitemap.xml` from the known public routes: - `/` - `/tattoos` -
`/gallery` - `/courses`

Include the configured canonical domain and account for the GitHub Pages
base path during the initial deployment. Do not include `/admin`, draft
content, or preview-only routes. The contact section is an anchor on the
home page and does not need its own sitemap entry.

Make the sitemap generation repeatable and ensure the generated file is
included in the exported deployment output.

## 12. 404 behaviour

Create a custom Next.js 404 page.

The requested behaviour is to send visitors back to the home page when
they visit an unknown URL. Implement a reliable client-side redirect or
equivalent static-host-compatible fallback that works on GitHub Pages,
taking the configured base path into account.

Avoid redirect loops. If the redirect cannot happen immediately, show a
brief Hebrew message and a visible link to the home page as a fallback.

## 13. Accessibility and quality

-   Use semantic landmarks (`header`, `nav`, `main`, `section`,
    `footer`).
-   Ensure keyboard navigation and visible focus states.
-   Ensure dropdowns and mobile navigation are accessible.
-   Maintain sufficient colour contrast.
-   Provide useful alt text.
-   Avoid relying on colour alone to communicate information.
-   Check RTL layout at narrow and wide screen sizes.
-   Ensure links and buttons have clear Hebrew labels.
-   Avoid layout shifts from images by specifying aspect ratios or
    dimensions.
-   Check for broken links and missing assets before deployment.

## 14. Future e-commerce considerations (do not implement yet)

The gallery will eventually connect to Supabase and Grow for purchasing
physical paintings. Design with this future in mind, but keep the
current release informational and static.

Likely future responsibilities:

-   Supabase: product records, product availability, stock, orders,
    customer references, and possibly subscription references.
-   R2: artwork images and protected digital downloads.
-   Grow: payment processing, refunds, and potentially recurring billing
    if supported by the selected Grow plan/API.
-   Serverless backend (for example Cloudflare Workers): create/verify
    payment sessions, receive and validate Grow webhooks, update orders
    and inventory, and issue secure download links.

Important future implementation rules: - Never trust a browser redirect
alone as proof of payment. - Verify payment status server-side and
process authenticated provider webhooks. - Update stock atomically to
prevent overselling unique paintings. - Keep payment secrets on the
server only. - Store digital originals in private storage and provide
time-limited or otherwise protected download access. - Confirm Grow's
current API capabilities, webhook support, recurring billing features,
fees, and commercial terms before implementation. - Do not store raw
card details.

## 15. Suggested implementation sequence

1.  Inspect both repositories, especially `shamap` for design
    inspiration and `siboni` for existing code and configuration.
2.  Inspect the existing Next.js version, router, dependencies, and
    deployment setup before changing anything.
3.  Confirm a TinaCMS 3.12+ setup that supports the required visual
    editing workflow and GitHub Pages publishing process.
4.  Establish global RTL document settings, typography, colour tokens,
    and responsive layout.
5.  Build shared header, navigation, footer, buttons, cards, and section
    components.
6.  Implement the home page and its services/contact sections.
7.  Implement `/tattoos`, `/gallery`, and `/courses`.
8.  Configure TinaCMS collections and visual editing for all
    client-editable content and images.
9.  Add temporary branding, favicon, Open Graph image, and content
    placeholders.
10. Add SEO metadata, custom 404 behaviour, and build-time sitemap
    generation.
11. Configure GitHub Actions and test a production static export.
12. Test the deployed website, including `/admin`, TinaCMS
    authentication/editing, image replacement, mobile navigation, and
    all page routes.

Do not claim TinaCMS editing works until it has been tested on the
deployed GitHub Pages site with the intended client account workflow.

## 16. Definition of done

The initial version is complete when:

-   The site builds successfully as a static export.
-   GitHub Pages deployment works from the repository.
-   The website is Hebrew-first and RTL throughout.
-   The four public pages exist and are responsive.
-   The Services navigation item both links to `/#services` and exposes
    a working dropdown.
-   The home page has exactly three service cards.
-   The contact section exists at the bottom of the home page.
-   `/admin` opens the TinaCMS admin interface.
-   The client can visually select and edit text and images using the
    configured hosted TinaCMS workflow.
-   TinaCMS collections and field labels are in English.
-   Temporary logo, favicon, Open Graph image, and image placeholders
    exist.
-   Unknown routes redirect to the home page with a fallback link.
-   `sitemap.xml` is generated during deployment and contains only
    public routes.
-   The README documents the architecture, local development, TinaCMS
    setup, GitHub Pages deployment, environment variables, and future
    commerce integration.
-   No payment credentials or other secrets are committed to Git.
