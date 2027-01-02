# Leoruss Water Treatment and Supply Services — Official Website

A modern, responsive, static business website for **Leoruss Water Treatment and Supply Services**, a one-stop shop for swimming pool chemicals, equipment, accessories, lighting, and fittings in Naga City, Camarines Sur.

> Product and category imagery uses illustrative SVG graphics in the brand colors (`#398ACB`, `#07558D`, `#B8E3F8`, `#FFFFFF`, `#F4F8FB`, `#FFD229`). The homepage hero, About page, supporting social previews, and one gallery item use free Pexels stock photos credited below. These are placeholders, not photos of actual Leoruss stock or projects — replace them when real photos are available.

## Pages

| File | Description |
| --- | --- |
| `index.html` | Home page — hero, product categories, featured products, about, product advice & support, why choose us, FAQ, contact highlights, final call to action, footer |
| `about.html` | About Us — company profile, product range by category, approach, customer support steps, why choose Leoruss, call to action |
| `products.html` | Product catalog — category filters, search, result count, empty/reset states, product cards, product details modal, product gallery with lightbox |
| `services.html` | Product advice & support — chemical treatment feature panel plus five guidance cards, related category links, inquiry links, scope note, call to action |
| `contact.html` | Contact — clickable Phone/Email/Facebook/Address cards, accessible inquiry form (prepares an email), Google Map with external directions link |

## Features

- **Static, framework-free build** — plain HTML, CSS, and JavaScript with relative paths, suitable for GitHub Pages (including project subdirectories).
- **Accessible navigation** — skip-to-content link, sticky desktop navigation, keyboard-accessible mobile drawer with focus trap, Escape to close, focus restoration, scroll lock, and `aria-current="page"` active state.
- **Products catalog** — all 12 products across 5 categories; category filter bar with URL query support (`products?category=pool-chemicals`), live search, result count, clear button, empty-state reset, and accessible pagination (8 products per page, Previous/Next and numbered page buttons, `?page=` query support, resets to page 1 when filtering or searching).
- **Product details modal** — larger product image, category, description, optional specifications (shown only when product data includes `specs`), price/inquiry badge, product-specific email inquiry link, and Facebook inquiry link. Includes focus trap, Escape to close, backdrop click, scroll lock, and focus restoration.
- **Product gallery & lightbox** — captions, image counter, previous/next controls (buttons and arrow keys), Home/End keys, Escape, focus trap, scroll lock, and focus restoration.
- **Safe product rendering** — product text is escaped before rendering (names, descriptions, categories, specs, prices, image paths/alt text); missing images fall back to the category illustration or branded fallback image; missing descriptions and prices fall back gracefully.
- **Services guidance** — six existing topics (Chemical Treatment Advice, Pool Equipment Advice, Pool Lighting Solutions, Maintenance Support, Installation Guidance, Safety First) presented as a feature panel and supporting cards with category and inquiry links. Copy distinguishes product advice/selection from installation or on-site work, which is confirmed only on request.
- **Header call to action** — labeled "Browse Products" across all pages (there is no cart or checkout). Button labels are icon-led without decorative arrows.
- **Contact form (no backend)** — client-side validation for Full Name, Email, Phone (optional), Subject, and Message with inline errors, `aria-invalid`, and live status. On valid submit it prepares a `mailto:` email to `leorussbuilders2022@gmail.com` and opens the visitor's email app; the visitor must review and send the email. The site does not store submissions.
- **Service inquiry prefill** — links such as `contact?subject=Pool%20Equipment%20Advice` pre-fill the Subject field.
- **Clickable contact details** — tap-to-call (`tel:09435487503`), email (`mailto:`), Facebook page, and Google Maps address link in contact cards and footer.
- **Homepage FAQ accordion** — one answer open at a time, keyboard accessible.
- **Footer year** updated automatically; shared image fallback handling.
- **Motion & accessibility** — visible focus styles, semantic landmarks and heading hierarchy, reduced-motion support, accessible labels/alt text, and color contrast checked across pages.
- **SEO** — unique titles and meta descriptions, canonical URLs, Open Graph and Twitter card metadata, breadcrumb structured data on inner pages, and LocalBusiness/Store JSON-LD on the homepage. `robots.txt` and `sitemap.xml` are included for the GitHub Pages URL.

## Product data

Products and categories live in `js/products.js`:

- `PRODUCTS` — each entry can include:
  - `id` (unique), `name` (required), `category` (one of the five category IDs)
  - `description`, `price` (defaults to `"Inquire for Price"`)
  - `image`, optional `fallbackImage`, optional `imageAlt`
  - `specs` — optional object of label/value pairs, for example `{ "Pack Size": "1 kg", "Form": "Tablets" }`; rendered in the product modal only when present
  - `featured: true` — shows the product in the homepage featured section
- On load, entries are normalized: invalid categories become `uncategorized`, missing names are dropped, and missing descriptions/prices/images receive safe defaults.
- `PRODUCT_GALLERY` — independent gallery items with `image`, `title`, `description`, `alt`, optional `fallback`, and optional `category`.

Category IDs used by filters and links: `pool-chemicals`, `led-pool-lights`, `pool-cleaning`, `pool-equipment`, `pool-fittings`.

## Brand

- Primary Blue `#398ACB`, Deep Blue `#07558D`, Light Blue `#B8E3F8`
- White `#FFFFFF`, Light Gray `#F4F8FB`, Accent Yellow `#FFD229`
- Headings: Poppins; body: Inter (via Google Fonts). Icons: Font Awesome 6.5.0 (CDN, with Subresource Integrity).
- Active filter buttons use Deep Blue for legible white text contrast.

## Deployment to GitHub Pages

1. Create a GitHub repository (or use an existing one).
2. Upload or copy the site files (`index.html`, `about.html`, `products.html`, `services.html`, `contact.html`, `css/`, `js/`, `assets/`, `robots.txt`, `sitemap.xml`, `README.md`) into the repository root.
3. On GitHub → Settings → Pages, enable GitHub Pages for the repository (branch `main` or `master`).
4. The site is served at `https://<user>.github.io/<repo-name>/`. Canonical URLs, Open Graph URLs, structured data, `robots.txt`, and `sitemap.xml` are configured for `https://jes-ton-ni.github.io/LeoRuss-Enterprise/`. Update those URLs if the repository or custom domain changes.

The website is 100% static: no build step, no backend, and no server configuration. Relative paths are used for local assets and links, and extensionless links such as `about` and `products?category=pool-chemicals` work on GitHub Pages, which serves the matching `.html` files.

## Local preview

- Open `index.html` directly in a browser, or serve the folder with any static server. For example, with Node.js:

  ```bash
  npx serve .
  ```

- Or use VS Code's *Live Server* extension on `index.html`.

## SEO files

- `robots.txt` — allows crawlers and points to the sitemap.
- `sitemap.xml` — lists the homepage and the four main pages using the canonical GitHub Pages URLs.

## Screenshots

Page captures are saved in `screenshots/` (desktop captures are 1425 px wide inside a 1440 px viewport; mobile captures are 375 px wide):

- `homepage-hero-desktop.png`, `homepage-desktop.jpg`, `homepage-hero-mobile.png`, `homepage-mobile.jpg`
- `about-desktop.jpg`, `about-mobile.jpg`
- `products-desktop.jpg`, `products-mobile.jpg`
- `services-desktop.jpg`, `services-mobile.jpg`
- `contact-desktop.jpg`, `contact-mobile.jpg`

## Assets

- `assets/images/logo.svg` — horizontal Leoruss logo used in the header, drawer, and footer.
- `assets/images/logo-mark.svg` — standalone vector icon used as the SVG favicon.
- `assets/images/logo.jpg` — original artwork used as the vector reference and Apple touch icon.
- `assets/images/home-hero-pool.jpg` — stock photo of a swimming pool (not a Leoruss project); used on the homepage hero, homepage JSON-LD, and the Products page social preview. Source: Pexels photo 8134748, used under the [Pexels License](https://www.pexels.com/license/). Replace with a real project photo when available.
- `assets/images/home-about-pool.jpg` — stock photo of a residential pool (not a Leoruss project); used on the homepage About section and the Contact/Services social previews. Source: Pexels photo 33404118, used under the [Pexels License](https://www.pexels.com/license/). Replace with a real business or installation photo when available.
- `assets/images/pool-setting.jpg` — stock photo of a sunny pool deck overlooking the sea (not a Leoruss project); used on the About page supporting image, About page social preview, and the Products gallery item "Pool Setting Inspiration". Source: Pexels photo 261327, used under the [Pexels License](https://www.pexels.com/license/). Replace with a real business or installation photo when available.
- `assets/images/products/*.svg` — labelled illustrative graphics for pool chemicals, LED lights, cleaning accessories, equipment, and fittings. Placeholders, not photos of actual stock.
- `assets/images/categories/*.svg` — illustrative graphics for the five product categories.
- `assets/images/image-fallback.svg` — branded placeholder used automatically when a photo or illustration fails to load.
- `assets/images/hero-pool.svg` — legacy hero illustration, no longer used by any page (kept for reference).

## Contact

- Business name: Leoruss Water Treatment and Supply Services
- Phone: `0943 548 7503` (`tel:09435487503`)
- Address: Door 3, LF Bldg II, Concepcion Pequeña, Naga City, Camarines Sur
- Facebook: Leoruss Builders / LeorussEnterprise LE — https://www.facebook.com/leoruss.enterprise
- Email: `leorussbuilders2022@gmail.com`

Inquiries and orders are handled through Facebook, email, or phone. There is no cart, checkout, or online payment on the site. Prices are shown as "Inquire for Price" and are confirmed directly with the business.

## Information and assets still needed from the business

- Real photos of the storefront, interior, staff, stock, and completed pool projects (to replace the three Pexels stock photos and illustrative SVGs).
- Confirmed product specifications, variants, packaging sizes, and current stock details for each catalog item (only add verified values to the `specs` field).
- Confirmed pricing or a decision to keep all items inquiry-based.
- Confirmed pickup, delivery, and payment methods/coverage.
- Confirmed scope and availability of any installation, repair, or on-site maintenance work (the Services page currently describes product advice and selection only and says installation/on-site work is confirmed on request).
- Any business hours, service-area details, registration/permit numbers, or certifications the business wants published (none are currently claimed).
- A business-owned custom domain and email/brand OG image if desired.
