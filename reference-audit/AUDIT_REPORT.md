# SK Mobile – Poojara Telecom Homepage Reverse Engineering & Design Audit Report

**Reference URL:** [https://www.poojaratele.com/](https://www.poojaratele.com/)  
**Audit Date:** November 2026  
**Auditor:** Antigravity AI Assistant  
**Status:** Audit Completed – Ready for Review (No Implementation Started)

---

## 1. Executive Summary & Audit Overview

This audit documents the visual layout, structural composition, design tokens, responsive adaptations, and interactive patterns of the Poojara Telecom homepage (`https://www.poojaratele.com/`). The goal of this audit is to serve as the definitive architectural blueprint for recreating a high-fidelity, production-grade public website for **SK Mobile**, replacing Poojara's branding, product catalog, and regional attributes while preserving the established, commercially proven retail e-commerce visual architecture.

### Scope Compliance
- **Audit Target Only:** Strictly restricted to the public homepage and its navigation/footer.
- **CMS Isolation:** No central management system or backend database was accessed or altered.
- **Zero Premature Implementation:** No application code, build configurations, or dependencies have been modified or installed.
- **Verified Observations:** All findings are derived directly from live headless browser inspection via Playwright across multiple responsive viewports (1440px, 1280px, 768px, 390px, 360px).

---

## 2. Complete Section-by-Section Inventory (Top to Bottom)

The Poojara Telecom homepage employs an infinite-scroll modular feed structure orchestrated via Next.js and Izoleap headless PIMS/e-commerce feeds (`/pims/feeds/web/`). In total, the page comprises **26 distinct content sections** between the primary sticky header and the global footer.

| # | Section Name / Function | Layout Type | DOM Height (Desktop 1440px) | Grid / Column Structure | Image Count | Interactive Controls / CTAs | Key Content / Purpose |
|---|-------------------------|-------------|-----------------------------|-------------------------|-------------|------------------------------|----------------------|
| **H1** | **Top Utility Header** | Sticky Header (Tier 1) | 70px | Flexbox 4-part: Logo, Delivery Pin, Search, Store Locator, Account & Cart | 2 | Search input, Pincode modal, Store Locator link, Profile modal, Cart trigger | Primary brand identity & utility navigation |
| **H2** | **Category Navigation Bar** | Sticky Bar (Tier 2) | 57px | Horizontal scrollable flex bar with dropdown trigger | 0 | "All Categories" button + 11 category links | Direct taxonomy browsing with shadow elevation on scroll |
| **01** | **Hero Mega Banner** | Hero Single Column | ~550px | Full width (1320px container), aspect ratio ~1920x800 | 1 | Clickable banner anchor | High-impact flagship device promotion (e.g., iPhone/Samsung flagship) |
| **02** | **Secondary Promo Strip** | Hero Single Column | ~275px | Full width, aspect ratio 1920x400 | 1 | Clickable banner | Secondary hardware / accessory campaign |
| **03** | **Interactive Hero Slider** | Multi-slide Carousel | ~277px | Swiper/Slick slider with autoplay & pagination dots | 9 (3 active slides) | Prev/Next navigation, slide pagination indicators | High-rotation promotional offers, bank discounts & exchange bonuses |
| **04** | **Financial & EMI Partner Banner** | Single Column Strip | ~275px | 1320px container, aspect ratio 1920x400 | 1 | Partner outbound link (`poonawallafincorp.com`) | Consumer finance, 0% EMI schemes, and credit partner awareness |
| **05** | **Seasonal Campaign Banner** | Single Column Strip | ~275px | Full width, aspect ratio 1920x400 | 1 | Clickable campaign link | Festive / seasonal campaign spotlight |
| **06** | **Five-Column Category Grid (Set 1)** | 5-Column Grid Card Row | ~481px | 5 equal columns (desktop), 2-col (tablet), 1.2 scroll snap (mobile) | 5 | 5 Category card links | Visual category navigation (e.g., 5G Mobiles, Tablets, Smart Watches, Audio, Accessories) |
| **07** | **Promotional Mid-Strip 1** | Single Column Strip | ~275px | Full width banner | 1 | Clickable banner link | Specific brand festival or cash-back announcement |
| **08** | **Two-Column Split Promo Banner** | 2-Column Split (50/50) | ~280px | 2 equal columns with 16px gap | 2 | 2 Clickable promo cards | Paired product highlights (e.g., "Latest Earbuds" vs "Smart Watches") |
| **09** | **Five-Column Category Grid (Set 2)** | 5-Column Grid Card Row | ~481px | 5 equal columns | 5 | 5 Category cards | Secondary lifestyle category showcase (Laptops, Home Theater, Audio, etc.) |
| **10** | **Four-Column Deal Showcase** | 4-Column Grid Card Row | ~350px | 4 equal columns (desktop), 2-col (mobile) | 4 | 4 Deal cards | Tiered promotional cards / featured combo deals |
| **11** | **Multi-Item Deals Carousel** | Horizontal Banner Slider | ~301px | Continuous carousel slider showing 6 promotional slides | 12 (6 unique slides) | Carousel drag/swipe, navigation arrows | Rotating category offers and hot daily deals |
| **12** | **Promotional Mid-Strip 2** | Single Column Strip | ~275px | Full width banner | 1 | Clickable banner link | Extended warranty & device protection service banner |
| **13** | **"Shop By Price" Segment** | 3-Column Tier Cards | ~337px | 3 equal columns with section title | 3 | 3 Price bracket links | Budget segmentation: "Under ₹10,000", "₹10,000 - ₹20,000", "Above ₹20,000" |
| **14** | **Store Locator Promotion Banner** | Single Column Banner | ~275px | 1320px container | 1 | Outbound link to `/store-locator` | "Find your nearest store" retail presence push |
| **15** | **Five-Column Premium Tech Grid** | 5-Column Grid Card Row | ~481px | 5 equal columns | 5 | 5 Category cards | Smart Tech, Gaming Consoles, Drones, Premium Audio |
| **16** | **Promotional Mid-Strip 3** | Single Column Strip | ~275px | Full width banner | 1 | Clickable banner link | Exchange bonus / Trade-in program promotion |
| **17** | **"Your One-Stop Shop" Multi-Card** | Category Feature Showcase | ~728px | Asymmetric 5-card grid with title | 5 | 5 Curated category links | Highlights ecosystem: Smart Gadgets, Wearables, Mobile Accessories |
| **18** | **Two-Column Split Promo Banner 2** | 2-Column Split (50/50) | ~280px | 2 equal columns | 2 | 2 Clickable promo cards | Dual promotion (e.g., Apple Ecosystem vs Android Flagships) |
| **19** | **Brand Product Carousel: OnePlus** | Left Banner + Product Slider | ~528px | Left feature banner (1/4) + 4 Product Cards Carousel (3/4) | 10 | Wishlist icon, Compare button, Add to Cart, Carousel navigation | Featured brand product shelf with live prices, MRP, discounts & specs |
| **20** | **Brand Product Carousel: Redmi** | Left Banner + Product Slider | ~528px | Left feature banner + 4 Product Cards Carousel | 10 | Wishlist, Compare, Add to Cart, Specs pills | Budget/Mid-tier product carousel with discount badges |
| **21** | **Brand Product Carousel: Motorola** | Left Banner + Product Slider | ~528px | Left feature banner + 4 Product Cards Carousel | 10 | Wishlist, Compare, Add to Cart, Specs pills | Moto G & Edge series product shelf |
| **22** | **Brand Product Carousel: Tecno** | Left Banner + Product Slider | ~528px | Left feature banner + 4 Product Cards Carousel | 11 | Wishlist, Compare, Add to Cart, Specs pills | Entry-level 5G showcase |
| **23** | **Brand Product Carousel: Infinix** | Left Banner + Product Slider | ~528px | Left feature banner + 4 Product Cards Carousel | 10 | Wishlist, Compare, Add to Cart, Specs pills | Budget gaming & youth smartphones |
| **24** | **Brand Product Carousel: Vivo** | Left Banner + Product Slider | ~528px | Left feature banner + 4 Product Cards Carousel | 10 | Wishlist, Compare, Add to Cart, Specs pills | Vivo Y & V series camera smartphones |
| **25** | **"Shop By Categories" Circular Grid** | Icon/Circle Category Grid | ~217px | 5-column circular category icons with labels | 5 | Category circle navigation | Quick visual taxonomy jump-links |
| **26** | **"Shop By Brands" Marquee / Grid** | Brand Logo Carousel | ~166px | Horizontal logo slider with 19 partner brands | 19 | Brand page links | Trust anchors: Motorola, Redmi, Vivo, Apple, Google, OnePlus, Oppo, Samsung |
| **F1** | **Comprehensive Footer** | Multi-Column Mega Footer | ~502px | 5 Columns + Top Logo + Bottom Legal / Payment Bar | 7 | Policy links, Social links, Store links, App download buttons | Legal, contact, store info, app download, payment badges |

---

## 3. Header and Navigation Reverse Engineering

### A. Desktop Header Structure (Viewports >= 1024px)
- **Top Utility Header (`<header>`):**
  - **Height:** 70px fixed.
  - **Background:** White (`#FFFFFF`) with subtle bottom border / backdrop blur.
  - **Max Width:** Centered container matching `1320px` (laptop) up to `1440px` (desktop max).
  - **Components (Left to Right):**
    1. **Logo:** Width 96px - 120px, height ~44px. Anchor linked to `/`.
    2. **Delivery Location Selector:** Text "Delivery to [Pincode]", with location pin icon and modal trigger for pincode validation.
    3. **Global Search Input:** Centered flexible search bar (~450px width) with category selector dropdown, placeholder text, search magnifying glass icon.
    4. **Store Locator:** Icon + "Store locator" text button linking to physical store map.
    5. **Account / Profile:** Profile user avatar icon + "Profile" with dropdown options: Login/Sign Up, My Address, My Orders, Wishlist, Contact Support.
    6. **My Cart:** Cart shopping bag icon with dynamic badge count ("0"), opening side-cart drawer or cart page.
- **Sticky Sub-Header Category Navigation Bar (`#siteHeader`):**
  - **Height:** 57px.
  - **Position:** Sticky (`sticky -top-[1px] z-20`) with box-shadow (`shadow-lg`) when scrolling.
  - **Background:** White (`#FFFFFF`).
  - **Components:**
    - Left button: "All Categories" with hamburger icon and dropdown trigger.
    - Category Nav Links: `inline-flex` horizontal list (`font-medium`, 14px-15px, color `#000000`, hover `#FF5A00`), including: *Smart Mobile, Ipad, Tablets & Laptops, Accessories, Smart Tv & Audio, Smart Wearables, Small Home Appliance, Keypad Phones, Kitchen Appliances, Projector, Personal Care Appliances, Computer Accessories*.

### B. Mobile Navigation (Viewports < 768px)
- **Mobile Header Height:** 50px - 60px.
- **Background:** Light tint `#EEF8EE` transitioning to `#FFFFFF` on scroll.
- **Components:**
  - Hamburger menu button (`data-hs-overlay="#mobile-menu"`).
  - Centered brand logo.
  - Right utility icons: Search trigger, Wishlist, and Cart with badge.
  - Location strip pinned immediately beneath the header.
- **Mobile Navigation Drawer (`#mobile-menu`):**
  - Slides in from left (`width: 320px` or `85vw`).
  - Top section: "Get The App / Welcome Login" banner with primary CTA.
  - Full hierarchical category accordion list with right-chevron disclosure arrows.
  - Quick action links: Store Locator, Track Order, Customer Support, WhatsApp Help.

---

## 4. Visual Design System & Tokens

### A. Color Palette
- **Brand Primary:** `#FF5A00` (`rgb(255, 90, 0)`) – Signature high-energy orange used for primary CTAs, active states, discount highlights, and brand badges.
- **Brand Secondary / Dark Neutral:** `#111827` (`rgb(17, 24, 39)`) / `#212121` (`rgb(33, 33, 33)`) – Headings, primary text, and dark button elements.
- **Accent Red / Discount Badge:** `#E7422B` (`rgb(231, 66, 43)`) / `#BE1200` – Used for "% Off" badges and hot deals.
- **Surface & Backgrounds:**
  - Pure White: `#FFFFFF`
  - Subtle Page Grey: `#F2F2F2` / `#F6F6F6`
  - Warm Card Background: `#FAFAFA`
  - Footer Background: `#001926` / `#0E1726` (Deep dark slate/navy)
- **Borders & Dividers:** `#E5E7EB` (Light Gray) / `#E8E7E3`.
- **Text Hierarchy:**
  - Primary Headings & Product Titles: `#111827`
  - Subheadings & Secondary Labels: `#525252` / `#6B6B6B`
  - Muted Specs / Strikethrough MRP: `#A3A3A3` / `#9E9E9E`

### B. Typography
- **Primary Font Family:** `"Nunito Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Secondary / Display Font:** `Poppins, sans-serif` (used for select promotional banners and badges)
- **Hierarchy Scale:**
  - **Section Titles (H2):** 22px – 26px, Font-weight: `800` or `900` (Black/ExtraBold), Line-height: `1.25`, Tracking: `-0.01em`
  - **Card Headings (H3):** 16px – 18px, Font-weight: `700` (Bold), Line-height: `1.3`
  - **Product Titles:** 14px – 15px, Font-weight: `600` (SemiBold), 2-line clamped with ellipsis (`min-h-[40px]`)
  - **Price Displays:** 18px – 20px, Font-weight: `800` (ExtraBold), Color: `#111827` or `#FF5A00`
  - **Strikethrough MRP:** 12px – 13px, Font-weight: `400`, Color: `#A3A3A3`, Line-through
  - **Body / Subtitles:** 13px – 14px, Font-weight: `400`, Line-height: `1.5`
  - **Micro-labels / Badges:** 10px – 11px, Font-weight: `800`, Uppercase, Letter-spacing: `0.05em`

### C. Container Spacing, Elevation & Shapes
- **Max Widths:**
  - Desktop XL: `1440px` (Full wrapper `1920px`)
  - Desktop Large: `1320px` (Main content container `max-w-[1320px] mx-auto px-4`)
  - Tablet: `768px` (`px-4`)
  - Mobile: `100%` (`px-3`)
- **Border Radii:**
  - Product Cards: `rounded-xl` (`12px` to `16px`)
  - Promotional Banners: `rounded-lg` (`8px`) or sharp flush in full-width hero
  - Badges & Pills: `rounded-full` (`9999px`)
  - Action Buttons: `rounded-lg` (`8px`) or `rounded-full`
- **Box Shadows:**
  - Default Card: `0 1px 3px 0 rgba(0, 0, 0, 0.08)`
  - Hover Card: `0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)`
  - Sticky Header: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`

---

## 5. Responsive Design Audit (Cross-Device Breakdown)

| Viewport | Container Width | Header Behavior | Hero & Banners | Multi-Column Grids | Product Carousels | Mobile Nav |
|----------|-----------------|-----------------|----------------|--------------------|-------------------|------------|
| **Desktop (1440px)** | 1320px – 1440px | Full 2-tier sticky header (70px + 57px) | Full bleed or 1320px centered; 1920x800 aspect ratio | 5 columns (Grids 06, 09, 15) | Left banner (25%) + 4 product cards (75%) | Standard desktop navigation |
| **Laptop (1280px)** | 1200px – 1280px | 2-tier sticky header; search input scales to 380px | Scaled proportionally without cropping | 5 columns with compressed 12px card gap | Left banner (25%) + 4 product cards | Standard desktop navigation |
| **Tablet (768px)** | 720px – 768px | Compact header; category bar scrolls horizontally | Scaled aspect ratio; no horizontal overflow | 3 columns or 2.5 scroll-snap cards | Left banner stacked on top; 2.5 cards visible with swipe | Compact search bar, tablet drawer |
| **Mobile (390px)** | 100% (366px inner) | Single row sticky header (56px) + floating bottom bar | Scaled to mobile aspect ratio (~390x160 to 390x200) | Stacks into 2-column grid or horizontal scroll carousel | 1.3 to 1.5 cards visible per swipe; touch drag enabled | Hamburger icon opens slide-out drawer |
| **Small Mobile (360px)** | 100% (336px inner) | Single row sticky header with minified icons | Proportional downscaling, zero text clipping | 2 compact columns with 8px gap | 1.2 cards visible per swipe | Fullscreen mobile drawer |

---

## 6. Interaction and Animation Inventory

1. **Category Navigation Sticky Behavior:**
   - On initial page load: Sits directly beneath the utility header.
   - On downward scroll > 70px: Primary utility header slides up partially (`lg:-top-[72px]`), and category bar pins securely at `-top-[1px]` with an elevated box-shadow (`shadow-lg`).
2. **Promotional Sliders & Carousels:**
   - **Autoplay:** Enabled with 4000ms delay; pauses on hover/touch.
   - **Looping:** Infinite loop enabled.
   - **Controls:** Left/Right circular arrow buttons (`opacity-0` until container hover, then `transition-opacity duration-300 opacity-100`). Bottom pagination dots with active pill expansion.
3. **Product Card Hover Interactions:**
   - **Elevation:** Card translates upward by `-4px` with smooth CSS transition (`transform 0.25s ease-in-out`).
   - **Shadow:** Transition from subtle border to `shadow-xl`.
   - **Image Zoom:** Product image scales subtly (`scale-105`) inside an `overflow-hidden` container.
   - **Action Buttons:** "Add to compare" and "Wishlist" heart icon illuminate orange on hover.
4. **Mobile Drawer Transitions:**
   - Off-canvas overlay sliding from `-translate-x-full` to `translate-x-0` in `300ms ease-out` with backdrop blur and semi-transparent dark backdrop.
5. **Floating Store / Support Actions:**
   - Floating WhatsApp / Customer Help button pinned at `bottom: 30px, right: 30px` (desktop) and `bottom: 65px, right: 15px` (mobile).

---

## 7. Screenshot Evidence Catalog

All visual evidence has been captured across responsive viewports and saved directly in the project workspace:

- `reference-audit/screenshots/01_desktop_1440_fullpage.png` – Complete desktop full-length page snapshot.
- `reference-audit/screenshots/02_desktop_header_nav.png` – High-resolution capture of desktop utility header and category bar.
- `reference-audit/screenshots/03_desktop_footer.png` – Full footer layout with columns, links, and payment methods.
- `reference-audit/screenshots/04_desktop_hero_banner.png` – Flagship Hero promotional banner.
- `reference-audit/screenshots/05_desktop_top_slider.png` – Multi-slide promotional carousel with pagination.
- `reference-audit/screenshots/06_desktop_five_column_grid.png` – Five-column category promotional card grid.
- `reference-audit/screenshots/07_desktop_product_carousel.png` – Brand-featured product shelf with live pricing and cards.
- `reference-audit/screenshots/08_desktop_shop_by_brands.png` – Partner brand logo marquee.
- `reference-audit/screenshots/09_desktop_shop_by_categories.png` – Taxonomy category circular navigation.
- `reference-audit/screenshots/10_laptop_1280_fullpage.png` – Full-page responsive snapshot at 1280px.
- `reference-audit/screenshots/11_tablet_768_fullpage.png` – Full-page responsive snapshot at 768px.
- `reference-audit/screenshots/12_mobile_390_fullpage.png` – Full-page responsive snapshot at 390px.
- `reference-audit/screenshots/13_mobile_390_header.png` – Mobile header view at 390px.
- `reference-audit/screenshots/14_mobile_390_nav_drawer.png` – Open mobile navigation drawer.
- `reference-audit/screenshots/15_small_mobile_360_fullpage.png` – Full-page responsive snapshot at 360px.
- `reference-audit/sections_data.json` – Machine-readable extraction of all 26 sections, heights, DOM classes, and image metadata.

---

## 8. Technology & Implementation Feasibility

### Observable Reference Stack
- **Framework:** Next.js (Pages Router, React 18, React Query/SWR).
- **CSS / Styling:** Tailwind CSS with custom theme extensions (`electronics-themecolor`, `bg-electronics-primary`).
- **UI Components:** Preline UI / HTMLStream overlay triggers (`data-hs-overlay`).
- **Data Architecture:** Izoleap headless PIMS/e-commerce CDN (`izoleapv4-prod-assets.izoleap.com`).
- **Infinite Scrolling:** `react-infinite-scroll-component` chunked in 10-item page blocks.
- **Sliders:** Swiper / React-Slick with CSS hardware acceleration.

### Technology Assessment for SK Mobile Recreation
| Candidate Stack | Fit for SK Mobile Landing Page | Performance & SEO | Hosting Compatibility (Oracle Cloud VM / Hostinger) | Maintainability | Recommendation Status |
|-----------------|--------------------------------|-------------------|-----------------------------------------------------|-----------------|-----------------------|
| **Next.js (App Router / SSG)** | Excellent | Top-tier (Static HTML + React hydration) | Runs as Docker container or Node app on Oracle VM, or static export on Hostinger | High; component-driven | **Recommended Option 1** (Best if full e-commerce is added later) |
| **Astro + Tailwind CSS** | Outstanding | Best-in-class (Zero JS by default, islands for sliders) | Directly deployable as pure static HTML to Hostinger or Nginx on Oracle VM | Highest; lightweight, extremely fast | **Recommended Option 2** (Best for pure landing page fidelity & speed) |
| **Vite + React SPA** | Moderate | Poor SEO unless prerendered | Easy static deployment | Moderate | Not recommended for public retail SEO |

*Note: In accordance with project instructions, no stack is locked or initialized in this phase.*

---

## 9. SK Mobile Adaptation Specification

| Reference Feature / Section | Poojara Telecom Element | SK Mobile Adaptation Strategy | Design / Brand Notes |
|-----------------------------|-------------------------|-------------------------------|----------------------|
| **Brand Identity** | Poojara Telecom logo, "30-min delivery" Gujarat focus | **SK Mobile** logo, tagline (e.g. "Your Trusted Mobile & Electronics Partner") | Retain clean corporate header hierarchy; update primary orange to SK Mobile brand colors if specified, or maintain modern retail orange/navy. |
| **Header Pin & Stores** | Gujarat store locator & delivery pin modal | SK Mobile store locator (physical branches & service zones) | Keep pincode checker component; hook to SK Mobile coverage areas. |
| **Hero Slider & Banners** | Poojara co-branded festive & carrier banners | High-resolution SK Mobile retail banners | Replace partner logos with SK Mobile authorized dealer banners (Apple, Samsung, OnePlus, Xiaomi). |
| **Five-Column Grids** | Poojara category promotional art | Custom SK Mobile category iconography & banners | Match exact 1:1 card aspect ratios with high-res photography. |
| **Brand Product Carousels** | Poojara catalog products & pricing | SK Mobile curated smartphone lineups (OnePlus, Samsung, Apple, Vivo, Redmi) | Preserve layout: Left promotional feature banner + 4-card horizontal carousel. |
| **Finance / EMI Banners** | Poonawalla Fincorp / regional NBFC schemes | Standard retail finance schemes (Bajaj Finserv, HDFC No-Cost EMI, Cashify Exchange) | Keep layout intact; replace financial partner badges. |
| **Footer & Legal** | Poojara corporate address, Gujarat locations, app store links | SK Mobile corporate address, customer support contacts, social links | Keep 5-column layout; remove references to Poojara app unless SK Mobile app exists. |

---

## 10. Section-by-Section Implementation Roadmap (For Future Phase)

When approved to move to implementation, execution should follow these sequential phases:

- **Phase 1: Foundation & Design Tokens**
  - Configure Tailwind design tokens (colors, font family `Nunito Sans`, container max widths, card shadows, border radii).
  - Setup responsive layout shell (`Header`, `CategoryNav`, `MainContainer`, `Footer`).
- **Phase 2: Header & Navigation Implementation**
  - Build 2-tier sticky header with category dropdown and search bar.
  - Implement mobile responsive header with off-canvas drawer navigation.
- **Phase 3: Hero & Promotional Banner System**
  - Implement Hero single-column banner and interactive multi-slide carousel.
  - Build responsive split-banner components (50/50, 4-column, 5-column grids).
- **Phase 4: Product Carousel & Deal Showcase Components**
  - Build brand product shelf (left promotional vertical banner + 4-card responsive product carousel).
  - Implement product card subcomponents: discount badge, spec pills, price formatting, compare and wishlist triggers.
- **Phase 5: Taxonomy & Brand Trust Sections**
  - Build "Shop By Price" tiered cards.
  - Build "Shop By Categories" circular icon navigation.
  - Build "Shop By Brands" responsive logo marquee.
- **Phase 6: Mega Footer & Floating Utilities**
  - Implement 5-column footer with policy links, contact details, and payment badges.
  - Add floating WhatsApp / Customer Support button.
- **Phase 7: Visual Polish & Cross-Device Verification**
  - Verify layout parity against reference screenshots at 1440px, 1280px, 768px, 390px, and 360px.

---

## 11. Known Inspection Limitations & Unresolved Questions

1. **User Authentication & Dynamic Cart:** 
   - Observed that login uses an OTP-based modal overlay and cart uses an off-canvas drawer. Since this audit is strictly restricted to the landing page layout, internal account dashboard flows were not audited.
2. **Infinite Scroll vs Static SSR:**
   - The reference website uses client-side infinite scroll to load sections 11 through 26. For SK Mobile's public website, we recommend static server rendering (SSR/SSG) for all 26 sections to achieve significantly superior SEO indexing and zero scroll lag.
3. **SK Mobile Brand Guidelines:**
   - Awaiting confirmation of SK Mobile's exact brand color codes (e.g., whether to adopt a signature hue or retain the tested retail orange `#FF5A00` / deep navy palette).
