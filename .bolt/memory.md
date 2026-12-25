# Project memory

## Product intent & audience

- Premium retail website for Mahadev Stationery, a stationery shop in Bengaluru, Karnataka (map coords 12.8820675, 77.672364).
- Dual deliverables: a full interactive Vite+React storefront and a Blogger-importable XML template carrying the same design.
- Core flows: browse categories, search/filter products, WhatsApp enquiry (message dynamically includes product name), Google Maps directions, contact form with validation.
- Audience: local students and office customers; site must feel like a professional retail brand, not a generic shop template.
- No fake data: no invented phone numbers, hours, prices, testimonials, or stock status. Business info is editable placeholders/config. No payment/checkout functionality.

## Brand personality & voice

- Warm, welcoming, trustworthy neighbourhood brand with premium, editorial polish ("Apple-level detail").
- Voice: friendly and inviting ("Everything You Need to Create, Learn & Imagine").

## Visual design & UX direction

- Palette: warm off-white background, deep navy type, sunshine yellow accent, subtle pastel blue/orange accents.
- Rounded product cards, soft shadows, subtle borders, generous whitespace, strong visual hierarchy.
- Subtle hover/scroll animations; avoid heavy gradients, clutter, and generic layouts.
- Sticky responsive navbar with search icon and prominent WhatsApp enquiry button.
- Sections: Hero, Category cards (8 proposed categories, editable), Featured Products grid, Why Choose Us, About, Location (embedded Google Map + directions), Contact, Footer.
- Product cards: image (graceful fallback for missing images), name, optional price, availability status, WhatsApp enquiry button.
- Mobile-first responsive; no horizontal overflow; semantic HTML, lazy-loaded images, accessible contrast, SEO metadata.
- Vite+React, Tailwind classes, lucide-react icons only (per `.bolt/prompt`); `@/` path alias; modular components (Navbar, Hero, CategorySection, ProductGrid, ProductCard, AboutSection, LocationSection, ContactSection, Footer); business data in separate editable files.

## Decisions, constraints & rationale

- Blogger XML template maintained as a separate importable file alongside the React app, mirroring the same sections/styling — user needs Blogger deployment.
- Reviews section: only the user-supplied 4.8-star review summary is shown; no invented testimonials.
- Contact details (phone, WhatsApp number, hours) are editable config placeholders; never hardcode unverified values.
- WhatsApp number must remain a configurable setting (keep it in the editable config; never commit real/demo numbers to memory).
- Product/category data editable and flagged as proposed, not confirmed inventory.

## Open questions & assumptions

- User will supply shop images ("i will give u some images") — pending; currently using remote stock photography placeholders.
- Actual phone, WhatsApp number, opening hours, and prices still unknown — awaiting user values.
- Confirmed in-stock product list not provided; current categories/products are proposals.
- Whether the Blogger XML or React site is the primary deployment target is not stated.