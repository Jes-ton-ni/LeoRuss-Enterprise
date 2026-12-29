# Leoruss Water Treatment and Supply Services — Official Website

A modern, responsive, professional e-commerce style business website for **Leoruss Water Treatment and Supply Services**, your one-stop shop for swimming pool chemicals, equipment, accessories, lighting and fittings.

> Note: the original promotional banner attachment is no longer available. Product and category imagery uses SVG illustrations in the brand colors (`#398ACB`, `#07558D`, `#B8E3F8`, `#FFFFFF`, `#F4F8FB`, `#FFD229`), while the homepage hero and About sections use free Pexels stock photos (credited below). Swap in real LeoRuss photos when you have them.

## Pages

| File | Description |
| --- | --- |
| `index.html` | Home page — sticky navigation, hero, product categories, featured products, about, services, why choose us, FAQ, contact, footer |
| `products.html` | All products — category filter bar, search, product cards, product gallery, product details modal |
| `about.html` | About Us — company introduction, commitments, customer satisfaction |
| `services.html` | Services and solutions offered by the business |
| `contact.html` | Contact information cards and inquiry form (mailto fallback) |

## Features

- **Responsive navigation menu** — sticky nav on desktop, slide-out drawer on mobile
- **Smooth scrolling** between sections
- **Product category filtering** (Pool Chemicals, LED Pool Lights, Pool Cleaning, Pool Equipment, Pool Fittings)
- **Product search** by name, category or description
- **Product details modal** showing full product details
- **Responsive image gallery** with lightbox on the products page
- **Facebook & email contact** — inquiries via Facebook page links or email
- **Email inquiry** — via `mailto:leorussbuilders2022@gmail.com`
- **Back-to-top button**
- **Scroll animations** (fade-in on reveal)
- **Mobile-friendly contact buttons** (stacked)
- **Clickable contact details** — tap-to-call phone, email, and Google Maps location link
- **Homepage FAQ accordion** — one answer open at a time, keyboard accessible
- **Footer year** updated automatically

## Product data

Products live in `js/products.js` (`PRODUCTS` array). Each entry has: `id`, `name`, `category`, `description`, `image` and `featured` (show in the homepage featured section). Add, edit or remove entries there.

## Brand colors

- Primary Blue `#398ACB`, Deep Blue `#07558D`, Light Blue `#B8E3F8`
- White `#FFFFFF`, Light Gray `#F4F8FB`, Accent Yellow `#FFD229`

Fonts: Poppins (headings), Inter (body), via Google Fonts.

## Deployment to GitHub Pages

1. Create a GitHub repository (or use an existing one).
2. Upload or copy this entire folder (`index.html`, `about.html`, `products.html`, `contact.html`, `services.html`, `css/`, `js/`, `assets/`, `README.md`) into the repository root.
3. On GitHub → Settings → Pages, enable GitHub Pages for the repository (branch `main` or `master`).
4. The site will be available at `https://<your-user>.github.io/<repo-name>/` (or the custom domain you set).

The website is 100% static: no build step, no backend, no server configuration. Relative paths are used throughout so it works under a GitHub project subdirectory.

## Local preview

- Open `index.html` directly in a browser, or
- Use any static server, e.g. VS Code's *Live Server* extension → "Live Preview" on `index.html`.

## Homepage preview screenshots

Final desktop (1440px) and mobile (375px) captures are saved in `screenshots/`:

- `screenshots/homepage-hero-desktop.png` — desktop hero and navigation
- `screenshots/homepage-desktop.jpg` — full desktop homepage
- `screenshots/homepage-hero-mobile.png` — mobile hero and navigation
- `screenshots/homepage-mobile.jpg` — full mobile homepage

## Assets to replace later

- `assets/images/logo.svg` — horizontal Leoruss logo used in the header, drawer and footer
- `assets/images/logo-mark.svg` — standalone vector icon
- `assets/images/logo.jpg` — original artwork used as the vector reference
- `assets/images/logo.svg` — legacy logo lockup (unused)
- `assets/images/hero-pool.svg` — legacy hero illustration (no longer used on the homepage)
- `assets/images/products/*.svg` — labelled illustrative graphics for pool chemicals, LED lights, cleaning accessories, equipment and fittings. These are placeholders, not photos of actual Leoruss stock.
- `assets/images/categories/*.svg` — illustrative graphics for the 5 product categories, cropped consistently across the category cards
- `assets/images/home-hero-pool.jpg` — illustrative stock photo of a swimming pool (not a LeoRuss project). Source: Pexels photo 8134748, used under the [Pexels License](https://www.pexels.com/license/). Replace with a real project photo when available.
- `assets/images/home-about-pool.jpg` — illustrative stock photo of a residential pool (not a LeoRuss project). Source: Pexels photo 33404118, used under the [Pexels License](https://www.pexels.com/license/). Replace with a real business or installation photo when available.
- `assets/images/image-fallback.svg` — lightweight branded placeholder used automatically if a homepage photo or category illustration fails to load.

## Contact

- Phone: `09435487503`
- Address: Door 3, LF Bldg II, Concepcion Pequeña, Naga City, Camarines Sur
- Facebook: Leoruss Builders / LeorussEnterprise LE (https://www.facebook.com/leoruss.enterprise)
- Email: `leorussbuilders2022@gmail.com`

Edit `index.html` (contact section + footer), `about.html`, `services.html` and `contact.html` placeholder texts as needed (marked `TBD`).
