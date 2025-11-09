# Nonna Maria's Kitchen - Design Guidelines

## Design Approach

**Reference-Based Approach:** Drawing inspiration from artisanal e-commerce (Etsy) combined with heritage food brands. Emphasis on warmth, authenticity, and emotional storytelling while maintaining clear, accessible e-commerce functionality for the 45-75 age demographic.

**Core Principles:**
- Warmth and heritage over modern minimalism
- Generous spacing for readability and touch-friendliness
- Large, clear typography suitable for older users
- Prominent food photography and family imagery
- Trust signals throughout

## Typography

**Font Families:**
- Headings: Serif font (e.g., Playfair Display, Merriweather) for traditional, warm feel
- Body: Clean sans-serif (e.g., Open Sans, Lato) for optimal readability
- Accent: Handwritten-style font for personal touches (e.g., "Nonna's Recipe")

**Scale:**
- Hero headlines: text-5xl to text-7xl (large, welcoming)
- Section headings: text-3xl to text-4xl
- Product names: text-2xl
- Body text: text-lg (larger for older demographic)
- Minimum touch target: 44px for all interactive elements

## Layout System

**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Section padding: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8 to gap-12
- Card padding: p-6 to p-8

**Container Strategy:**
- Full-width hero and storytelling sections: w-full with inner max-w-7xl
- Product grids: max-w-6xl
- Content/story sections: max-w-4xl for readability

## Component Library

### Homepage Structure (6-8 sections)

**1. Hero Section:**
- Full-viewport height (90vh) with large, warm photograph of Maria and Giuseppe in their kitchen
- Overlay with blurred background button containing primary CTA
- Large headline: "Authentic Italian Flavors from Our Family to Yours"
- Subheadline: Trust indicator ("Handcrafted in Brooklyn for 15 Years")

**2. Featured Products:**
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Large product images with subtle shadow/border
- Product name, short description, price prominently displayed
- "Add to Cart" and "View Details" buttons (min 44px height)

**3. Family Story Preview:**
- 2-column layout: left = family photo gallery (masonry or carousel), right = story excerpt
- "Read Our Story" CTA leading to full About page
- Handwritten accent font for pull quote

**4. Product Categories:**
- 4-column grid showcasing category tiles (Sauces, Meats, Pasta, Gift Boxes)
- Category image, name, item count
- Hover state with slight lift effect

**5. Customer Testimonials:**
- 3-column grid with customer photos, quotes, names
- Star ratings prominently displayed
- Authentic, personal testimonial cards with generous padding

**6. Trust Signals Bar:**
- Icons with supporting text: Authentic Ingredients | Family Recipes | Refrigerated Shipping | Secure Checkout
- Single row, 4 columns on desktop, stacked on mobile

**7. Newsletter/Stay Connected:**
- 2-column: left = email signup form, right = social media links and contact info
- Large, accessible input fields and button

### Product Catalog Pages

**Product Grid:**
- 3-column on desktop, 2-column tablet, 1-column mobile
- Large product images (4:3 aspect ratio)
- Clear pricing, stock indicators
- Quick "Add to Cart" on card, "View Details" link
- Filter/sort bar at top with generous spacing

**Product Detail Page:**
- 2-column layout: left = large product image with zoom capability, right = details
- Product name (text-3xl), price (text-2xl, prominent)
- Story section: "Nonna's Note" in handwritten font with recipe background
- Ingredients list with clear typography
- Quantity selector with large +/- buttons (min 44px)
- Large "Add to Cart" button (full-width on mobile)
- Storage/preparation instructions in expandable sections
- "You May Also Like" product grid below

### Shopping Cart

**Cart Summary:**
- Line items with product image, name, quantity controls, price
- Large quantity adjustment buttons
- Subtotal, shipping details, tax clearly separated
- Prominent total in larger, bold text
- "Continue Shopping" and "Proceed to Checkout" buttons with equal prominence

### Checkout Page

**Stripe Integration:**
- Single column flow on mobile, 2-column on desktop (left = form, right = order summary)
- Large, clearly labeled form fields
- Progress indicator at top
- Trust badges near payment section
- Order summary sticky on desktop

### About Page

**Story Sections:**
- Hero: Large family portrait with story headline
- Timeline: Immigration story with photos and text
- Cooking Methods: Photo grid showing traditional preparation
- Customer Love: Extended testimonials with photos
- Meet the Family: Individual profiles with photos

### Contact Page

**2-column layout:**
- Left: Contact form with large fields, clear labels
- Right: Store hours, phone (clickable), email, address, small map
- FAQ accordion below with common questions (shipping, returns, custom orders)

## Navigation

**Header:**
- Logo (left), main navigation (center), cart icon with count + search (right)
- Sticky on scroll with subtle shadow
- Categories dropdown with images for each category
- Mobile: Hamburger menu with full-screen overlay

**Footer:**
- 4-column grid: About links, Shop links, Customer service, Newsletter signup
- Social media icons (large, accessible)
- Secondary navigation, trust badges, payment icons

## Images

**Essential Images:**
1. **Hero:** Warm, inviting photo of Maria and Giuseppe in their kitchen, preparing food together (landscape, high-quality)
2. **Product Photography:** 10 professional food photos (sauces, meats, pasta, gift boxes) - well-lit, appetizing, consistent style
3. **Family Gallery:** 6-8 candid photos of the family at work, in the store, with customers
4. **Category Headers:** 4 images representing each product category
5. **About Page:** Family portrait, vintage photos from Italy, kitchen/preparation shots
6. **Background Textures:** Subtle Italian-inspired patterns (optional for section dividers)

**Image Treatment:** All photos should feel warm, authentic, and personal - not overly polished stock photography.

## Accessibility & UX for Older Demographic

- Minimum text size: 18px for body content
- High contrast ratios throughout
- Clear visual hierarchy with generous whitespace
- No auto-playing carousels or animations
- Persistent cart icon with visible count
- Breadcrumb navigation on product pages
- Clear error messages with solutions
- Visible focus states for keyboard navigation