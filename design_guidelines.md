# Design Guidelines: L'Essence Du Mug

## Design Approach

**Selected Approach**: Reference-Based (E-commerce)  
**Primary References**: GoCase (primary inspiration), Shopify minimalist themes, modern DTC brands  
**Justification**: E-commerce site requiring visual appeal to drive purchases, product-focused with strong brand identity, trend-sensitive market positioning.

**Core Principles**:
- Clean product showcase with generous whitespace
- Intuitive navigation mimicking GoCase's simplicity
- Mobile-first responsive design
- Fast, lightweight pages prioritizing product imagery

---

## Typography

**Font Stack**: Google Fonts via CDN
- **Primary (Headings)**: Outfit or Montserrat - weights 400, 600, 700
- **Secondary (Body)**: Inter or DM Sans - weights 400, 500

**Hierarchy**:
- Hero Headlines: text-5xl md:text-6xl, font-bold
- Section Titles: text-3xl md:text-4xl, font-semibold
- Product Names: text-xl md:text-2xl, font-semibold
- Category Labels: text-sm uppercase tracking-wide
- Body Text: text-base leading-relaxed
- Price Display: text-2xl font-bold
- Button Text: text-sm md:text-base font-medium

---

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16  
**Common Patterns**:
- Section padding: py-12 md:py-16
- Component spacing: gap-4 md:gap-6
- Container margins: px-4 md:px-8
- Card padding: p-4 md:p-6
- Button padding: px-6 py-3

**Grid Structure**:
- Product grids: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Category showcase: grid-cols-2 md:grid-cols-4
- Max container width: max-w-7xl mx-auto

---

## Component Library

### Navigation
- Sticky header with logo (left), category links (center), cart icon (right)
- Mobile: Hamburger menu with slide-in drawer
- Secondary nav: category pills/tags below main nav
- Cart icon with item count badge

### Product Cards
- Square aspect ratio product image with hover zoom
- Product name below image
- Price prominently displayed
- Quick "Add to Cart" button on hover (desktop)
- Rating stars (if applicable)
- "New" or "Sale" badges in top corner

### Product Detail Page
- Large product image gallery (main image + thumbnails)
- Right sidebar: product info, price, quantity selector, prominent CTA
- Tabs below for description, specifications
- "You May Also Like" grid at bottom

### Shopping Cart
- Side drawer (desktop) or full page (mobile)
- Line items with thumbnail, name, quantity controls, remove option
- Prominent subtotal and checkout button
- Continue shopping link

### Homepage Sections
1. **Hero**: Full-width banner with lifestyle product image, headline, CTA button with blur background
2. **Category Grid**: 4-column showcase of main categories with images
3. **Featured Products**: 4-column product grid with "Shop Now" CTA
4. **Value Props**: 3-column icons with short descriptions (fast shipping, quality, personalization)
5. **Instagram Feed**: 6-image grid linking to social
6. **Newsletter**: Centered signup with benefit copy

### Forms
- Input fields: border-2 rounded-lg px-4 py-3
- Labels: text-sm font-medium above inputs
- Error states: border red with error message below
- Success states: green checkmark icon
- Contact form: single column with full-width inputs

### Buttons
- Primary CTA: rounded-full px-8 py-3 font-medium shadow-lg
- Secondary: rounded-full px-6 py-2 border-2
- Icon buttons: rounded-full p-3
- Hover states built into component

---

## Images

**Hero Section**: YES - Large hero image required  
**Description**: Lifestyle photography showing mugs in use (coffee table setting, hands holding mug, gift-giving scenarios)

**Image Placements**:
1. **Homepage Hero**: Full-width lifestyle shot (1920x800px) with products in natural setting
2. **Category Cards**: Square category images (600x600px) showing representative mug designs
3. **Product Images**: High-quality product photography on clean background (1000x1000px)
4. **About Page**: Brand story images, workspace/production photos
5. **Instagram Section**: User-generated content grid (square format)

**Image Treatment**:
- Clean, bright photography with good lighting
- Consistent background style (white or lifestyle)
- Hero buttons require backdrop-blur-sm for legibility

---

## Page-Specific Layouts

### Homepage (7 sections)
1. Hero with CTA
2. Category showcase grid
3. Best sellers product grid
4. Value propositions
5. Featured collection
6. Instagram feed
7. Newsletter signup

### Product Listing (Catalog)
- Filters sidebar (collapsible on mobile)
- 3-4 column product grid
- Sort dropdown (top right)
- Pagination or infinite scroll

### Product Detail
- 2-column layout: gallery left, info right
- Mobile: stacked vertically
- Sticky add-to-cart on mobile

### About Page
- Hero with brand story
- Mission statement section
- Founder/team introduction
- Production process showcase

### Contact
- 2-column: form left, info/map right
- Contact methods, hours, social links

---

## Accessibility & Performance

- Icon library: Heroicons via CDN
- Lazy loading for product images
- Alt text required for all images
- Focus states on all interactive elements
- Keyboard navigation support
- ARIA labels for cart count, menu toggles

---

**Design Deliverable Quality**: This creates a polished, GoCase-inspired e-commerce experience with strong visual hierarchy, intuitive navigation, and product-first design that drives conversions while maintaining the minimalist aesthetic.