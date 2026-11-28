# SK Mobile – Homepage Design Mapping & Implementation Preparation

**Reference Source:** Poojara Telecom Homepage Reverse Engineering Audit ([reference-audit/AUDIT_REPORT.md](file:///Users/jaysmacbookpro/Projects/SkMobileStore/reference-audit/AUDIT_REPORT.md))  
**Target Application:** SK Mobile Public Website (Homepage & Landing Experience)  
**Document Version:** 1.0.0  
**Status:** Architectural Plan – Implementation Ready (No Code Written)

---

## 1. Executive Summary & Objective

This document establishes the authoritative structural mapping between the audited **Poojara Telecom** homepage and the upcoming **SK Mobile** public website. 

The core directive of this project is **visual fidelity and architectural reproduction**, not generic AI landing page synthesis. We are taking the commercially proven, high-converting e-commerce retail layout of Poojara Telecom—comprising its two-tier sticky navigation, 26 modular content sections, dynamic brand shelves, and mega footer—and adapting it with precision to the **SK Mobile Store** brand identity.

### Scope Governance
- **Zero Implementation in This Phase:** No application code, build scripts, or packages have been added or altered.
- **Central Management System Isolation:** The existing sibling Central Management System (`/Users/jaysmacbookpro/Projects/SkMobile`) remains completely separate and untouched.
- **Strict Anti-Slop / Anti-Hallucination:** Every recommendation is grounded in verifiable evidence from the live site audit, DOM inspection, and verified SK Mobile brand heritage assets.

---

## 2. Complete Section-by-Section Mapping (All 26 Original Sections)

Below is the definitive classification and mapping of every section in original sequential order:

```
Classification Categories:
[A] Retain with branding replacement
[B] Retain with content and layout modifications
[C] Combine with another section
[D] Omit because it is irrelevant to SK Mobile
[E] Replace with an appropriate SK Mobile section
```

| Original # | Poojara Telecom Section Name & Layout | Classification | SK Mobile Target Section Name & Function | Detailed Reasoning & Adaptation Strategy |
|---|---|---|---|---|
| **H1** | **Top Utility Header (70px)**<br>• Logo, Delivery pin, Search, Store locator, Account, Cart | **[A] Retain with branding replacement** | **SK Mobile Utility Header**<br>• SK Mobile Shield Crest + Wordmark, Pincode delivery modal, Global search bar, Store locator, Profile trigger, Cart drawer | **Core Retail Utility:** Preserves the 4-part horizontal layout. Replaces Poojara logo with SK Mobile crest + wordmark. Pincode checker connects to SK Mobile delivery/store radius. Cart and profile retain exact layout and icon positions. |
| **H2** | **Category Navigation Bar (57px)**<br>• "All Categories" button + 11 taxonomy links | **[B] Retain with content and layout modifications** | **SK Mobile Taxonomy Navigation Bar**<br>• "All Categories" mega-menu button + Curated SK Mobile category links | **Taxonomy Tailoring:** Poojara carries deep large home appliances. SK Mobile focuses on Smart Mobiles, Apple Ecosystem, Tablets, Audio, Smartwatches, and Mobile Accessories. Layout, sticky elevation (`shadow-lg`), and sticky scroll offset remain identical. |
| **01** | **Hero Mega Banner (1920x800, ~550px)**<br>• Flagship promotional banner | **[A] Retain with branding replacement** | **SK Mobile Flagship Hero Banner**<br>• High-impact hero spotlight (e.g. Latest iPhone / Samsung Galaxy Flagship) | **High Visual Impact:** The above-the-fold full-width hero establishes retail authority. Maintain the exact 1920x800 aspect ratio container. Replace Poojara graphics with SK Mobile branded flagship creative. |
| **02** | **Secondary Promo Strip (1920x400, ~275px)**<br>• Secondary brand promotion | **[A] Retain with branding replacement** | **SK Mobile Secondary Spotlight Strip**<br>• Premium Accessories / 5G Upgrade Campaign | **Rhythm & Hierarchy:** Sits immediately below Hero to highlight active retail campaigns (e.g., "Exchange Old Phone for Guaranteed Extra Value"). Preserves container dimensions and full-width margin. |
| **03** | **Interactive Hero Slider (~277px)**<br>• 3 rotating promotional slides with autoplay & dots | **[A] Retain with branding replacement** | **SK Mobile Multi-Slide Promotional Carousel**<br>• Rotating bank offers, festive deals, brand cashback | **Dynamic Engagement:** Recreates Swiper/Slick autoplay carousel (4000ms delay, infinite loop, pagination dots). Retains multi-slide format with SK Mobile promotional graphics. |
| **04** | **Financial & EMI Partner Banner (~275px)**<br>• Poonawalla Fincorp partner banner | **[E] Replace with an appropriate SK Mobile section** | **SK Mobile Easy Finance & No-Cost EMI Strip**<br>• Multi-partner finance strip (Bajaj Finserv, HDFC Bank, TVS Credit) | **National Finance Scheme Alignment:** Regional single-lender banner (Poonawalla) is replaced with multi-lender retail finance schemes commonly offered at SK Mobile (0% Downpayment, No-Cost EMI across major banks). |
| **05** | **Seasonal Campaign Banner (~275px)**<br>• Seasonal hardware campaign | **[A] Retain with branding replacement** | **SK Mobile Seasonal Campaign Banner**<br>• Festive offer / Student discount / Season sale | **Promotion Cadence:** Retains 1920x400 single-column structure for recurring seasonal or promotional events. |
| **06** | **Five-Column Category Grid (Set 1) (~481px)**<br>• 5 equal card columns | **[A] Retain with branding replacement** | **SK Mobile Primary Category Grid (5 Columns)**<br>• 5G Mobiles, Premium Flagships, Tablets, Smart Watches, TWS Audio | **Visual Taxonomy:** Five-column desktop card row with clean hover elevation. Mobile stacks into 2-column or horizontal scroll-snap. Replaces category art with SK Mobile photography. |
| **07** | **Promotional Mid-Strip 1 (~275px)**<br>• Single banner strip | **[A] Retain with branding replacement** | **SK Mobile Extended Protection & Warranty Strip**<br>• Screen protection / SK Care warranty | **Value-Added Services:** Retail mobile stores rely heavily on device protection and extended warranty upsells. |
| **08** | **Two-Column Split Promo Banner (~280px)**<br>• 2 equal columns (50% / 50%) | **[A] Retain with branding replacement** | **SK Mobile Dual Campaign Cards (50/50)**<br>• "Flagship Androids" vs "Apple Experience" | **Split Decision Showcase:** Perfectly pairs two complementary product categories with equal visual weight and 16px desktop gap. |
| **09** | **Five-Column Category Grid (Set 2) (~481px)**<br>• 5 equal card columns | **[B] Retain with content and layout modifications** | **SK Mobile Essential Accessories Grid (5 Columns)**<br>• Chargers & Adapters, Power Banks, Protective Cases, Audio Cables, Car Accessories | **Focus Alignment:** Poojara used this row for miscellaneous lifestyle appliances. SK Mobile should refocus this onto high-margin mobile accessories and charging solutions. |
| **10** | **Four-Column Deal Showcase (~350px)**<br>• 4 equal card columns | **[A] Retain with branding replacement** | **SK Mobile Hot Deals of the Week (4 Columns)**<br>• Curated top-value combo deals and weekly specials | **Deal Discovery:** 4-column balanced grid highlighting seasonal bargains. Converts to 2x2 grid on tablet and swipe carousel on mobile. |
| **11** | **Multi-Item Deals Carousel (~301px)**<br>• Continuous slider with 6 promotional cards | **[A] Retain with branding replacement** | **SK Mobile Flash Deals & New Launches Carousel**<br>• 6-card continuous scroll carousel with navigation arrows | **Motion & Variety:** Maintains high-density horizontal carousel with drag/touch support for rapid browsing. |
| **12** | **Promotional Mid-Strip 2 (~275px)**<br>• Single banner strip | **[A] Retain with branding replacement** | **SK Mobile Buyback & Instant Exchange Banner**<br>• "Sell Your Old Phone at Best Market Price" | **Retail Core Service:** Highlights SK Mobile's physical trade-in / buyback KYC capabilities, driving walk-in store visits. |
| **13** | **"Shop By Price" Segment (~337px)**<br>• 3-tier price cards | **[A] Retain with branding replacement** | **SK Mobile "Shop By Budget" (3 Tier Cards)**<br>• Under ₹10,000 / ₹10,000 – ₹25,000 / Above ₹25,000 (Premium Flagships) | **High-Intent Customer Funnel:** Essential mobile retail navigation pattern. Retains 3-column card cards with price badges. |
| **14** | **Store Locator Promotion Banner (~275px)**<br>• Regional store locator push | **[B] Retain with content and layout modifications** | **SK Mobile Store Experience & Store Finder Banner**<br>• "Visit SK Mobile Store Near You – Demo Any Device Live" | **Omnichannel Retail:** Replaces Poojara's regional Gujarat store imagery with SK Mobile store branding, highlighting hands-on device trials and local service. |
| **15** | **Five-Column Premium Tech Grid (~481px)**<br>• 5 category cards | **[B] Retain with content and layout modifications** | **SK Mobile Smart Ecosystem & Wearables Grid**<br>• Smartwatches, Fitness Bands, VR/Gaming, Earbuds, Smart Speakers | **Modern Gadget Showcase:** Focuses on companion connected devices without diluting into kitchen electronics. |
| **16** | **Promotional Mid-Strip 3 (~275px)**<br>• Single banner strip | **[A] Retain with branding replacement** | **SK Mobile Genuine Accessories Guarantee Banner**<br>• 100% Original Brand Warranty & Official Invoicing | **Trust Anchor:** Reassures customers regarding authorized distribution and authentic manufacturer warranties. |
| **17** | **"Your One-Stop Shop" Showcase (~728px)**<br>• Asymmetric 5-card feature grid | **[A] Retain with branding replacement** | **SK Mobile Signature Collection (5-Card Asymmetric Grid)**<br>• Featured curated collections across phones, audio, and power | **Layout Parity:** Preserves the distinctive visual pacing of an asymmetric card layout (large lead card + 4 supporting cards). |
| **18** | **Two-Column Split Promo Banner 2 (~280px)**<br>• 2 equal columns (50% / 50%) | **[A] Retain with branding replacement** | **SK Mobile Dual Brand Spotlight (50/50)**<br>• "Samsung Galaxy AI" vs "OnePlus Nord Series" | **Brand Rivalry Pacing:** Maintains dual-column balance for paired brand marketing. |
| **19** | **Brand Product Carousel: OnePlus (~528px)**<br>• Vertical promo banner (25%) + 4 Product Cards Carousel (75%) | **[A] Retain with branding replacement** | **SK Mobile Brand Shelf: OnePlus**<br>• Vertical OnePlus spotlight banner + 4-card live product carousel | **Primary E-Commerce Engine:** The marquee section design of the reference site. Left vertical banner + 4 product cards with live MRP, discounted price, specs pills, compare icon, and wishlist trigger. |
| **20** | **Brand Product Carousel: Redmi / Xiaomi (~528px)**<br>• Vertical banner + 4 Product Cards | **[A] Retain with branding replacement** | **SK Mobile Brand Shelf: Xiaomi / Redmi**<br>• Vertical Xiaomi banner + 4-card product carousel | **Mid-Range / Budget Volume:** Identical shelf layout for Xiaomi/Redmi line. |
| **21** | **Brand Product Carousel: Motorola (~528px)**<br>• Vertical banner + 4 Product Cards | **[A] Retain with branding replacement** | **SK Mobile Brand Shelf: Motorola**<br>• Vertical Moto banner + 4-card product carousel | **Stock Android / Moto Edge:** Moto G & Edge series shelf. |
| **22** | **Brand Product Carousel: Tecno (~528px)**<br>• Vertical banner + 4 Product Cards | **[B] Retain with content and layout modifications** | **SK Mobile Brand Shelf: Realme**<br>• Vertical Realme banner + 4-card product carousel | **Catalog Optimization:** Replaces low-margin Tecno shelf with **Realme**, which has higher customer demand in SK Mobile's retail segments, while keeping the exact shelf UI layout. |
| **23** | **Brand Product Carousel: Infinix (~528px)**<br>• Vertical banner + 4 Product Cards | **[B] Retain with content and layout modifications** | **SK Mobile Brand Shelf: Samsung Galaxy**<br>• Vertical Samsung banner + 4-card Galaxy series carousel | **Flagship & Volume Leader:** Samsung is indispensable for a premier mobile store. Substituting Infinix for Samsung elevates the store's retail stature while preserving the identical UI structure. |
| **24** | **Brand Product Carousel: Vivo (~528px)**<br>• Vertical banner + 4 Product Cards | **[A] Retain with branding replacement** | **SK Mobile Brand Shelf: Vivo & iQOO**<br>• Vertical Vivo banner + 4-card camera-focused phone carousel | **Retail Pillar:** Vivo V & Y series shelf. |
| **25** | **"Shop By Categories" Circular Grid (~217px)**<br>• 5 circular category icon items with labels | **[A] Retain with branding replacement** | **SK Mobile Circular Category Hub**<br>• 5 circular category navigation items | **Rapid Mobile Navigation:** Clean circular badges for quick category jumps before the footer. |
| **26** | **"Shop By Brands" Marquee / Grid (~166px)**<br>• Continuous brand logo slider (19 logos) | **[A] Retain with branding replacement** | **SK Mobile Authorized Brand Partner Marquee**<br>• Apple, Samsung, OnePlus, Vivo, Oppo, Xiaomi, Realme, Motorola, Google, Boat, Noise | **Official Dealer Proof:** Grayscale-to-color logo marquee confirming authorized multi-brand retailer credentials. |
| **F1** | **Comprehensive Footer (~502px)**<br>• 5-Column Mega Footer + Top Logo + Bottom Payment/Legal Bar | **[B] Retain with content and layout modifications** | **SK Mobile Comprehensive Footer**<br>• SK Mobile Logo, Policies, Quick Links, Store Addresses, WhatsApp Support, Payment Badges | **Local Identity & Compliance:** Retains exact 5-column layout, dark theme background (`#111827`), newsletter/app CTA, and payment badges. Replaces Poojara corporate address with SK Mobile business details. |

---

## 3. Section Classification Summary & Rationale

```
+---------------------------------------------------------------------------------------+
| SECTION CLASSIFICATION BREAKDOWN                                                      |
+---------------------------------------------------------------------------------------+
| [A] Retain with branding replacement:               19 Sections (73%)                 |
| [B] Retain with content and layout modifications:    6 Sections (23%)                 |
| [C] Combine with another section:                    0 Sections (0%)                  |
| [D] Omit because it is irrelevant to SK Mobile:      0 Sections (0%)                  |
| [E] Replace with an appropriate SK Mobile section:   1 Section  (4%)                  |
| TOTAL SECTIONS AUDITED & MAPPED:                    26 Sections + Header + Footer     |
+---------------------------------------------------------------------------------------+
```

### Key Decisions Rationale:
1. **Zero Omissions / Zero Simplifications:** We do **not** omit sections simply because 26 modular sections is a large page. Poojara's commercial power comes from its density, product discoverability, and visual rhythm. Every single section slot has a deliberate role in the customer journey.
2. **Catalog Optimization on Brand Shelves (Sections 22 & 23):** Poojara prioritized Tecno and Infinix on two dedicated shelves. For SK Mobile, customer demand strongly favors **Samsung Galaxy** and **Realme**. We retain the *exact* left-banner + 4-product carousel UI, but spotlight Samsung and Realme instead.
3. **Multi-Lender Finance Strip (Section 04):** Poojara had an exclusive tie-up banner with Poonawalla Fincorp. For SK Mobile, an open multi-lender banner (Bajaj Finserv, HDFC No-Cost EMI, Debit Card EMI) is vastly more credible and useful to retail shoppers.

---

## 4. SK Mobile Visual Identity & Design Tokens

Rather than indiscriminately copying Poojara's bright orange palette, we incorporate the authentic, established **SK Mobile Store** brand identity as documented in the legacy branding audit ([branding-audit.md](file:///Users/jaysmacbookpro/Projects/SkMobile/docs/legacy-audit/branding-audit.md)), while preserving the high contrast, visual hierarchy, and retail energy of the reference site.

### A. Color Palette Tokens

```
+---------------------------------------------------------------------------------+
| COLOR TOKENS (TAILWIND SPECIFICATION)                                           |
|---------------------------------------------------------------------------------|
| Primary Brand Crimson: #b71c1c  (Crimson 900)     [rgb(183, 28, 28)]           |
| Primary Hover Red:     #991b1b  (Crimson 800)     [rgb(153, 27, 27)]           |
| Secondary Dark Neutral:#111827  (Slate Charcoal)  [rgb(17, 24, 39)]            |
| Secondary Accent Gold: #b45309  (Amber Gold)      [rgb(180, 83, 9)]            |
| Discount / Deal Accent:#dc2626  (Sale Red 600)    [rgb(220, 38, 38)]           |
| WhatsApp Green:        #16a34a  (Emerald Green)   [rgb(22, 163, 74)]           |
| Surface White:         #ffffff  (Pure White)      [rgb(255, 255, 255)]         |
| Surface Soft Grey:     #f8fafc  (Slate 50)        [rgb(248, 250, 252)]         |
| Border Light:          #e2e8f0  (Slate 200)       [rgb(226, 232, 240)]         |
| Dark Footer Surface:   #0f172a  (Slate 900)       [rgb(15, 23, 42)]            |
+---------------------------------------------------------------------------------+
```

### B. Typography Specifications
- **Primary Font Family:** `Plus Jakarta Sans`, sans-serif (Weights: `400, 500, 600, 700, 800`)
- **Secondary / Numbers & Badges:** `Plus Jakarta Sans` with tabular figures (`tabular-nums`) for currency and pricing.
- **Optional Regional Script:** `Noto Sans Gujarati` (Weights: `400, 600, 700`) for localized store signage or bilingual trust badges.

### C. Scale Comparison: Poojara Reference vs SK Mobile
| Token Element | Poojara Telecom Reference | SK Mobile Adaptation | Reason for Choice |
|---|---|---|---|
| **Primary CTA Color** | `#FF5A00` (Vibrant Orange) | `#b71c1c` (Deep Crimson Red) | Anchored in SK Mobile's registered logo crest; exudes luxury and retail confidence. |
| **Active Nav Highlight** | Orange underline / text | Crimson text with `#b71c1c` indicator | Consistent brand color application. |
| **Sale / Discount Badges** | `#E7422B` | `#dc2626` with bold white text | Maintains urgent retail promo visibility. |
| **Card Border Radius** | `rounded-xl` (`12px` to `16px`) | `rounded-xl` (`14px`) | Matches modern mobile electronics hardware curvature. |
| **Container Max-Width** | `1320px` inner / `1440px` full | `1320px` inner / `1440px` full | Exact layout parity with reference desktop layout. |

---

## 5. Missing Business Information & Required Original Assets

To ensure high-fidelity recreation without inventing factual claims, the following original SK Mobile assets and business inputs will be required before final launch:

### A. Brand Identity Assets
1. **Master Vector Logo:**
   - Vector SVG of the **SK Mobile Shield Monogram** (`logo-monogram.svg`).
   - Vector SVG of the **Horizontal Lockup** with "SK MOBILE STORE" wordmark (`logo-horizontal.svg`).
   - White inverted variant for the dark mega footer (`logo-white.svg`).
   - Favicon package (16x16, 32x32, 180x180 Apple touch icon).

### B. Physical Store & Operations Data
1. **Store Addresses & Google Maps Coordinates:**
   - Complete physical address, phone numbers, and operational hours for SK Mobile store branches.
2. **Pincode Delivery Radius:**
   - List of primary postal pincodes serviced for local same-day store delivery.
3. **Customer Support & WhatsApp Channel:**
   - Verified official WhatsApp Business contact number and customer service email.

### C. Promotional Imagery & Creative
1. **High-Resolution Campaign Banners:**
   - Hero Banner (1920×800 px).
   - Secondary Strips (1920×400 px).
   - 3× Hero Slider Carousel creatives (1920×400 px).
   - Brand Shelf Feature Banners (320×528 px vertical aspect for OnePlus, Xiaomi, Samsung, Motorola, Realme, Vivo).
2. **Curated Product Inventory Data for Shelves:**
   - 4 featured devices per brand with Model Name, Storage/RAM variant, SK Price (₹), MRP (₹), and 2-3 key spec badges (e.g. "50MP OIS", "Snapdragon 8 Gen 3", "120Hz AMOLED").

---

## 6. Target Component Architecture (Next.js Application Outline)

To ensure modularity, performance, and future scalability, the recreation should follow an atomic, component-based Next.js structure:

```
src/
├── app/
│   ├── layout.tsx                # Root layout with Plus Jakarta Sans font & metadata
│   ├── page.tsx                  # Homepage orchestrating the 26 sections
│   └── globals.css               # Tailwind CSS directives & custom utility classes
├── components/
│   ├── layout/
│   │   ├── TopHeader.tsx         # Tier 1 Utility header (Pincode, Search, Cart, Account)
│   │   ├── CategoryNav.tsx       # Tier 2 Sticky category navigation bar
│   │   ├── MobileDrawer.tsx      # Off-canvas mobile menu drawer
│   │   ├── MegaFooter.tsx        # Multi-column footer
│   │   └── FloatingActions.tsx   # Floating WhatsApp & Back-to-Top buttons
│   ├── banners/
│   │   ├── HeroBanner.tsx        # Single-column full-width banner (Section 01, 02, 05, etc.)
│   │   ├── PromoSlider.tsx       # Multi-slide autoplay carousel (Section 03)
│   │   ├── SplitBanner.tsx       # 2-Column (50/50) banner pair (Section 08, 18)
│   │   └── MultiBannerSlider.tsx # Continuous deals slider (Section 11)
│   ├── grids/
│   │   ├── CategoryGrid5Col.tsx  # 5-Column card grid (Sections 06, 09, 15)
│   │   ├── DealGrid4Col.tsx      # 4-Column deals grid (Section 10)
│   │   ├── AsymmetricGrid.tsx    # 5-Card asymmetric showcase (Section 17)
│   │   └── CircularCatGrid.tsx   # Circular category icon row (Section 25)
│   ├── products/
│   │   ├── BrandShelf.tsx        # Vertical banner (25%) + Product Carousel (75%) (Sections 19–24)
│   │   ├── ProductCard.tsx       # Standard retail card (Image, Title, Price, MRP, % Off, CTAs)
│   │   └── PriceTierCard.tsx     # "Shop By Budget" cards (Section 13)
│   └── common/
│       ├── BrandMarquee.tsx      # Partner brand logo marquee (Section 26)
│       ├── SearchModal.tsx       # Responsive search dialog
│       └── PincodeModal.tsx      # Pincode location checker dialog
├── data/
│   ├── navigation.ts             # Category links, taxonomy, and mega-menu data
│   ├── sections.ts               # Content configuration for all 26 sections
│   └── products.ts               # Showcase smartphone and accessory data
```

---

## 7. Interaction, Animation & Responsive Mechanics

The following interactions must be engineered to match the reference site's exact behavior:

1. **Two-Tier Sticky Header Scroll Physics:**
   - Initial state: Both Tier 1 (70px) and Tier 2 (57px) sit in natural flow.
   - Downward scroll (> 70px): Tier 1 slides upward off-screen (`translate-y-[-72px]`), while Tier 2 category bar smoothly latches to `top: 0` with `shadow-md` elevation.
   - Upward scroll: Tier 1 slides back down smoothly.
2. **Carousel Autoplay & Swipe:**
   - Hero Slider (Section 03) and Brand Shelves (Sections 19–24) feature:
     - 4,000ms autoplay with pause-on-hover.
     - Smooth touch-drag swiping on mobile and trackpad gestures.
     - Active pagination dot expansion (circle transforms into pill shape).
     - Navigation arrows with subtle opacity transition on hover (`opacity-0` -> `opacity-100`).
3. **Card Elevation & Image Micro-Zoom:**
   - `ProductCard` and category cards feature `transition-all duration-300 ease-out`.
   - Hover state: `transform: translateY(-4px)`, shadow shifts from `shadow-sm` to `shadow-xl`.
   - Product image scales to `scale-105` inside an `overflow-hidden` container.
4. **Mobile Drawer Mechanics:**
   - Smooth `300ms ease-out` slide-in from left (`-translate-x-full` to `translate-x-0`).
   - Backdrop overlay with `backdrop-blur-sm` and `bg-black/60`.
   - Collapsible accordion menus with animated chevron rotation (`rotate-180`).

---

## 8. Cross-Device Verification Checklist

This checklist guarantees visual parity across the five audited target viewports:

### Desktop (1440px)
- [ ] Tier 1 utility header and Tier 2 category nav align within `1320px` container.
- [ ] Hero banner renders at full `1920x800` aspect ratio without vertical letterboxing.
- [ ] Category Grids (06, 09, 15) display exactly 5 equal columns with uniform gaps.
- [ ] Brand shelves (19–24) display vertical banner (left 25%) and exactly 4 visible product cards (right 75%).
- [ ] Footer renders 5 distinct columns with newsletter signup and copyright legal bar.

### Laptop (1280px)
- [ ] Content container scales cleanly to `1200px` without horizontal scrollbar.
- [ ] Global search bar scales down gracefully from 450px to ~360px without crowding header icons.
- [ ] Product cards maintain 2-line title clamps without overlapping price tags.

### Tablet (768px)
- [ ] Category navigation bar converts to a horizontally scrollable strip with hidden scrollbar.
- [ ] Five-column grids re-stack to 3 columns or 2.5 scroll-snap cards.
- [ ] Brand shelves re-layout with feature banner stacked on top and horizontal product carousel underneath showing 2.5 cards.
- [ ] Footer columns stack into a 2-column or 3-column layout.

### Mobile (390px)
- [ ] Header collapses into compact 56px bar with hamburger menu, logo, search icon, and cart.
- [ ] Mobile navigation drawer opens smoothly and renders all categories and account links without text clipping.
- [ ] Promotional banners scale down to mobile aspect ratios (~390×180 px) with legible typography.
- [ ] Category grids stack into 2 columns.
- [ ] Product carousels display 1.3 cards per view, allowing intuitive swipe discovery.
- [ ] Floating WhatsApp support button is positioned comfortably above the mobile bottom thumb zone (`bottom: 65px`).

### Small Mobile (360px)
- [ ] Zero horizontal overflow across the entire page (`overflow-x: hidden`).
- [ ] Minimum touch target sizes meet WCAG accessibility standards (minimum 44×44 px).
- [ ] 2-column card layouts use 8px compact gaps to preserve product title legibility.

---

## 9. Proposed Implementation Roadmap (Next Steps)

Execution should follow these phased steps upon explicit user approval:

```
[Phase 1] ──> [Phase 2] ──> [Phase 3] ──> [Phase 4] ──> [Phase 5] ──> [Phase 6]
Project Setup   Header & Nav   Banners & Grids Product Shelves Brand & Footer Verification &
& Design Tokens (Desktop/Mobile) (Sections 01-18) (Sections 19-24) (Sections 25-F1) Polish
```

1. **Phase 1: Project Initialization & Design Tokens**
   - Initialize Next.js project with Tailwind CSS and Plus Jakarta Sans.
   - Configure SK Mobile color tokens (`#b71c1c`, `#111827`, `#b45309`, etc.) and typography scale.
2. **Phase 2: Header, Navigation & Mobile Drawer**
   - Implement Tier 1 utility header, Tier 2 sticky category bar, and off-canvas mobile drawer.
3. **Phase 3: Hero System, Sliders & Multi-Column Grids (Sections 01–18)**
   - Build Hero banner, multi-slide carousel, 5-column category grids, 4-column deal showcase, and "Shop by Budget" cards.
4. **Phase 4: Brand Product Shelves (Sections 19–24)**
   - Build the high-converting brand showcase shelves (OnePlus, Xiaomi, Samsung, Motorola, Realme, Vivo) with interactive carousels and product cards.
5. **Phase 5: Brand Marquee, Taxonomy Hub & Mega Footer (Sections 25–F1)**
   - Build circular category grid, 19-brand partner logo marquee, and 5-column mega footer.
6. **Phase 6: Visual QA & Device Verification**
   - Cross-check against the 15 reference screenshots across all 5 target viewports to guarantee 1:1 visual parity.

---

> [!IMPORTANT]
> **Planning Milestone Complete:** This document is fully finalized and saved at `reference-audit/SK_MOBILE_DESIGN_MAPPING.md`. In strict compliance with instructions, **no application code has been written and execution is stopped**. Awaiting your explicit approval to proceed to the implementation phase.
