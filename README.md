# KingsSynergy Group of Companies — Website

A responsive, SEO-friendly static corporate website built from the supplied `DEVELOPMENT-BRIEF.md`. No framework, build step or runtime dependencies are required.

## What is included

- Homepage with hero, identity, about introduction, five business divisions, partnership CTA, news empty state and contact preview.
- Supporting pages: `about.html`, `businesses.html`, `partnerships.html`, `news.html`, `contact.html`.
- Five reusable division templates in `businesses/`.
- Custom `404.html`, `sitemap.xml`, `robots.txt`, favicon and Open Graph image.
- Shared stylesheet (`assets/css/main.css`) and vanilla JavaScript (`assets/js/main.js`) for navigation, validation and scroll reveal.
- `CONTENT-REQUIREMENTS.md` listing everything that still needs to be supplied by the owner.

## Run locally

From the project directory:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any static file server works (for example `npx serve .`).

Open a page directly via `file://` is not recommended: some browsers restrict local assets. Use a local server.

## Deploy

Current Vercel production deployment: <https://kingssynergy.vercel.app> (project `kingssynergy` in the `arthurs-projects-0880c198` account).

To redeploy from this directory:

```bash
vercel --prod --yes --name kingssynergy
```

Canonical URLs, Open Graph URLs and `sitemap.xml` currently use `https://www.kingssynergy.com`. Connect that domain in Vercel when it is ready; no code changes are needed.

Upload the repository contents to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Apache or Nginx). There is no build command.

- Publish the project root as the web root.
- Keep `robots.txt` and `sitemap.xml` at the root.
- Configure the host to serve `404.html` for missing paths.
- Set up HTTPS before adding the site to search consoles.
- Replace placeholder canonical/OG URLs if the final domain differs from `https://www.kingssynergy.com`.

## File structure

```text
index.html                 Homepage
about.html                 About KingsSynergy
businesses.html            Division overview
partnerships.html          Partnerships & opportunities
news.html                  News & Insights (empty state)
contact.html               Contact details + enquiry form
404.html                   Not found page
businesses/                Five division detail pages
assets/css/main.css        Design tokens, layout and components
assets/js/main.js          Navigation, form validation, news renderer
assets/js/news.js          Empty news data source for a future CMS
assets/img/                Brand mark, favicon, OG image and licensed photos
assets/img/photos/         Locally hosted Malawi sector photography + image credits
image-credits.html         Public image attribution and reuse terms
CONTENT-REQUIREMENTS.md    Information still needed from the owner
DEVELOPMENT-BRIEF.md       Original development brief
```

## Maintenance

### Text and page content

Edit the relevant `.html` file directly. Shared visual styling lives in `assets/css/main.css`; design tokens are at the top of that file.

### Business divisions

All five division pages use the same section structure: hero, sector overview, opportunities, partnership CTA and related divisions. To change wording across all divisions, edit each page's `businesses/*.html` file. Introductory copy is taken from the brief and can be replaced when confirmed detail is available.

### News & Insights

`assets/js/news.js` intentionally contains an empty `window.KS_NEWS` array. The renderer in `assets/js/main.js` will replace the empty state when items are added:

```js
window.KS_NEWS = [
  {
    date: '12 June 2026',
    title: 'Example headline',
    summary: 'Short editorial summary.',
    url: 'news/example-article.html'
  }
];
```

A CMS can populate the same array from an API without changing the page layout.

### Contact form

The form has **no backend**. It validates input in the browser and then opens the visitor's email application with a prepared message to `Kingssynergy@gmail.com`. The page says this explicitly; no fake success state is shown.

To connect a real endpoint, replace the submit handler marked `Enquiry form: validation + mailto fallback` in `assets/js/main.js` with a `fetch()` call to your endpoint. Keep the existing validation and error nodes. Suggested endpoint requirements are in `CONTENT-REQUIREMENTS.md`.

Links from division pages pass the division name as an `?interest=` query parameter; the contact form pre-selects the matching option.

### Brand assets and photography

The original supplied promotional graphics were not available in the repository. `assets/img/logo-wordmark.svg` and `assets/img/favicon-mark.svg` are temporary typographic monograms, not copies of the official logo. Replace them with the original brand files when supplied, then regenerate `assets/img/og-image.png` with the official mark. Real Malawi photographs are stored locally under `assets/img/photos/`; the public `image-credits.html` page records authors, sources and licenses. The people shown in the Malawi farming and music photographs are Black Malawians. See `CONTENT-REQUIREMENTS.md`.

## Accessibility and SEO notes

- Semantic landmarks, skip link, labelled navigation, visible focus states and keyboard-operable mobile drawer (Escape closes; Tab is trapped inside).
- Reduced-motion preference is respected.
- Per-page title, description, canonical URL, Open Graph and Twitter metadata.
- Organization JSON-LD uses only supplied company information.
- Descriptive URLs, XML sitemap and robots.txt.
- No social profiles or business-directory claims have been invented.

## Verification checklist

Before launch, test:

- Every navigation link, including the mobile drawer.
- All five division pages and related-division links.
- Contact form validation, empty required fields and the mailto fallback.
- Desktop, tablet and mobile widths.
- Console for errors and all image requests for 404s.
- `robots.txt`, `sitemap.xml` and the custom 404 page.
