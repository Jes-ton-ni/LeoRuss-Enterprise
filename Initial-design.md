# Project: Leoruss Enterprise – Official Website

Act as a professional UI/UX designer and frontend web developer. Develop a modern, responsive, visually appealing e-commerce-style business website for **Leoruss Enterprise**, a one-stop shop for swimming pool chemicals, equipment, accessories, lighting, and fittings.

Use the attached Leoruss Enterprise promotional banner as the primary design reference.

## 1. Technology Stack and Hosting Requirements

IMPORTANT: The entire website must be deployable directly through **GitHub Pages**.

Use ONLY static frontend technologies:

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Bootstrap 5 (optional, for responsive layouts)
- Google Fonts
- Font Awesome or Lucide Icons

Strict restrictions:
- No PHP, Laravel, Node.js backend, Python, or other server-side technologies.
- No MySQL, PostgreSQL, or other database servers.
- No server-side APIs or backend dependencies.
- No build process that requires a backend server.
- All website functionality must work using static HTML, CSS, and JavaScript.
- Use GitHub Pages as the deployment and hosting platform.
- Use local JSON files or JavaScript objects for product information.
- Product inquiries and orders can be handled through WhatsApp, email, and external services.

The website must work when accessed directly through a GitHub Pages URL.

## 2. Branding and Color Theme

Follow the visual identity of the uploaded promotional banner.

Primary colors:

- Primary Blue: #398ACB
- Deep Blue: #07558D
- Light Blue: #B8E3F8
- White: #FFFFFF
- Light Gray: #F4F8FB
- Accent Yellow: #FFD229

Design direction:
- Blue and white must dominate the website.
- Use blue backgrounds for important sections and white backgrounds for content areas.
- Use yellow sparingly for CTA buttons and important highlights.
- Incorporate subtle gradients using different shades of blue.
- Maintain a clean, professional, modern, and trustworthy appearance.
- Use rounded corners, soft shadows, and consistent spacing.
- Use high-quality swimming pool and product photography.

Typography:
- Use Poppins or Montserrat for headings.
- Use Inter or Open Sans for body text.
- Make headings bold, clean, and easy to read.

## 3. Website Structure

Create the following pages or sections:

### A. Home Page

Design an impressive landing page.

**Navigation bar:**
- Leoruss Enterprise logo
- Home
- About Us
- Products
- Services
- Contact Us
- Shop Now button

Make the navigation sticky when scrolling.

**Hero section:**

Create a wide, visually attractive hero section featuring:
- Swimming pool background imagery.
- Product images showcasing pool chemicals and equipment.
- Large headline: "YOUR ONE-STOP POOL SHOP!"
- Supporting text: "Everything You Need for a Clean, Safe, and Beautiful Swimming Pool."
- Primary CTA: "EXPLORE PRODUCTS"
- Secondary CTA: "CONTACT US"

Use a modern two-column layout with text on one side and product imagery on the other.

### B. Product Categories

Create an attractive category section with image-based cards.

Include these categories based on the promotional banner:

1. Pool Chemicals
2. LED Pool Lights
3. Pool Cleaning Accessories
4. Pool Equipment
5. Pool Fittings

Each category card should contain:
- Category image
- Category name
- Short description
- Explore Products button

Cards should have subtle hover animations.

### C. Featured Products

Create a product showcase section.

Each product card should include:
- Product image
- Product name
- Product category
- Short description
- Price (optional; display "Inquire for Price" when no price is provided)
- View Details button
- Inquire via WhatsApp button

Use sample products initially, but structure the data so that products can easily be added, edited, or removed through a local JavaScript data file.

### D. About Us

Create a professional company introduction section.

Headline:
"Your Trusted Partner for Swimming Pool Solutions"

Include:
- Company introduction.
- Commitment to product quality.
- Swimming pool product solutions.
- Customer satisfaction.
- Why customers should choose Leoruss Enterprise.

Use a combination of company-related imagery and clean text layouts.

Do not invent company history, certifications, or awards. Use editable placeholder content where information has not yet been provided.

### E. Services Section

Present the services and solutions offered by the business.

Use attractive icon-based cards with descriptions. Keep the content editable so the actual services can be updated later.

### F. Why Choose Us?

Create a section highlighting:
- Wide Range of Pool Products
- Quality Products
- Reliable Customer Support
- Complete Pool Solutions
- Convenient Product Inquiries

Use icons and short descriptions.

### G. Contact Section

Create a professional contact area.

Display the following information from the promotional banner:

**Business:** Leoruss Enterprise

**Phone:** 09435487503

**Email:** leorussbuilders2022@gmail.com

**Facebook:** Leoruss Builders / LeorussEnterprise LE

Include:
- Contact information cards.
- WhatsApp inquiry button.
- Email inquiry button.
- Facebook page link placeholder.
- Contact form with name, email, phone, subject, and message.

Since the website is hosted on GitHub Pages without a backend, implement the contact form using a suitable external form service or a mailto-based fallback. Do not pretend that a form submission has been saved if no submission service is configured.

### H. Footer

Create a modern blue footer containing:
- Leoruss Enterprise logo.
- Short company description.
- Quick navigation links.
- Product categories.
- Contact details.
- Facebook link.
- Copyright information.

## 4. Additional Functionalities

Implement the following frontend functionalities:

1. Responsive navigation menu for mobile devices.
2. Smooth scrolling between sections.
3. Product category filtering.
4. Product search functionality.
5. Product details modal.
6. WhatsApp inquiry integration.
7. Email inquiry integration.
8. Back-to-top button.
9. Scroll animations.
10. Responsive image galleries.
11. Mobile-friendly contact buttons.

WhatsApp integration:
Use the phone number 09435487503 with the appropriate international format (+63), and generate pre-filled inquiry messages containing the selected product name.

## 5. UI/UX Design Guidelines

The website should look like a professionally designed swimming pool supply business website, not a generic template.

Design requirements:
- Modern, premium-looking interface.
- Large and attractive hero section.
- Consistent blue-and-white visual identity.
- High-quality pool and product imagery.
- Clear visual hierarchy.
- Generous white space.
- Attractive product cards.
- Smooth hover transitions.
- Subtle animations.
- Excellent mobile responsiveness.

Avoid:
- Excessive gradients.
- Too many different colors.
- Overcrowded sections.
- Unnecessary animations.
- Generic-looking layouts.
- Excessive text.

## 6. Suggested Project Structure

Organize the project as follows:

leoruss-enterprise/
│
├── index.html
├── about.html
├── products.html
├── contact.html
│
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   ├── hero-pool.jpg
│   │   ├── products/
│   │   └── categories/
│   │
│   └── icons/
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
│
├── js/
│   ├── main.js
│   ├── products.js
│   └── contact.js
│
└── README.md

## 7. GitHub Pages Deployment

Prepare the website for deployment using GitHub Pages.

Requirements:
- The homepage must be index.html.
- Use relative paths for local assets and navigation.
- Avoid absolute root paths that break GitHub project-site deployments.
- Ensure all links and assets work under a GitHub repository subdirectory.
- Include a README.md with setup and deployment instructions.
- No server configuration should be necessary.

## 8. Development Approach

Work in the following phases:

Phase 1: Establish the branding, color palette, typography, and website layout.

Phase 2: Develop the homepage, navigation, and hero section.

Phase 3: Develop product categories and featured product listings.

Phase 4: Develop About Us, Services, and Contact sections.

Phase 5: Implement JavaScript functionalities and responsive behavior.

Phase 6: Test the website on desktop, tablet, and mobile screen sizes.

Phase 7: Prepare the final project for GitHub Pages deployment.

## 9. Final Expected Result

Deliver a complete, modern, responsive, and professional website for Leoruss Enterprise.

The website should communicate the brand message:

**"YOUR ONE-STOP POOL SHOP!"**

It should make it easy for customers to:
- Discover swimming pool products.
- Browse product categories.
- View product information.
- Search for products.
- Send product inquiries through WhatsApp.
- Contact the business through email and Facebook.

Prioritize excellent visual design, usability, performance, and compatibility with GitHub Pages.

Start by developing the complete homepage design before proceeding to the other pages. Do not use a generic template. Follow the uploaded promotional banner as the primary visual reference.