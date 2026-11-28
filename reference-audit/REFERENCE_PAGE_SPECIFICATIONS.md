# Reference Page Specifications

**Target Reference:** [https://www.poojaratele.com/](https://www.poojaratele.com/)  
**Document Purpose:** Detailed technical and visual blueprint for all page types.

---

## 1. Homepage (`/`) Specification
- **Max Width:** `1320px` inner container, `1440px` / `1920px` wrapper.
- **Header:** 
  - Tier 1 (70px): Logo, Pincode selector with modal, Global search input, Store locator button, Account dropdown, Cart drawer button.
  - Tier 2 (57px): Sticky (`sticky -top-[1px] z-20`) with box-shadow (`shadow-lg`). Contains "All Categories" button with dropdown + 11 category links.
- **Main Content (26 Sections):**
  - Modular continuous feed matching exact heights and aspect ratios.
  - Carousels with 4,000ms autoplay, pause-on-hover, dot navigation, arrow indicators.
  - Five brand product shelves (OnePlus, Xiaomi, Motorola, Tecno/Realme, Infinix/Samsung, Vivo) featuring left vertical banner (25%) + 4-product card carousel (75%).
- **Footer:** 5-column mega footer with dark slate background (`#001926` / `#0E1726`), social icons, app download badges, policy links, payment partner logos.

---

## 2. Category & Brand Listing Page (`/category/[slug]`, `/brand/[slug]`)
- **Breadcrumbs:** `Home > Category > [Category Name]` (Font size 13px, muted grey `#6B6B6B`).
- **Layout:** 2-column layout (Sidebar + Product Grid):
  - **Left Sidebar (`w-[280px]` desktop, drawer on mobile):**
    - "Filters" heading with "Clear All" trigger.
    - Collapsible filter accordions: Categories, Subcategories, Brands, Availability (In Stock), Internal Storage (64GB, 128GB, 256GB, 512GB), RAM (4GB, 6GB, 8GB, 12GB), Colour, Price Range slider.
  - **Main Product Area:**
    - Top bar: Item count ("Showing X Products"), Sort dropdown ("Price: Low to High", "Price: High to Low", "Newest Arrivals", "Discount").
    - Grid: 3-column on desktop (`grid-cols-3 xl:grid-cols-4 gap-4`), 2-column on tablet/mobile (`grid-cols-2 gap-2 sm:gap-4`).
    - Product Card: Image (1:1 aspect), Discount pill (`% Off`), Title (2-line clamped), Price in bold orange/black, Strikethrough MRP, Specs pills, Wishlist heart, Compare checkbox, "Add to Cart" button.

---

## 3. Product Detail Page (`/product/[slug]`)
- **Breadcrumbs:** Full taxonomy path.
- **Top Product Section (2-Column Desktop Grid):**
  - **Left Gallery Column (`w-1/2`):**
    - Vertical thumbnail strip (4-6 thumbnails).
    - Large active image display with hover zoom (`zoom-in`).
    - Wishlist and Share floating triggers.
  - **Right Details Column (`w-1/2`):**
    - Brand pill and Full Product Title (`h1`, 24px-28px bold).
    - Star Rating & Review count badge.
    - Price block: Current Selling Price (large font `28px`), MRP strikethrough, Discount badge (`-X% OFF`), Tax inclusive note.
    - Variant Selection: Color circles/chips, RAM & Storage pills with active border.
    - Delivery Pincode Checker: Input with "Check" button, 30-min express delivery badge.
    - Action Buttons: "ADD TO CART" (Orange `#FF5A00`), "BUY NOW" (Dark `#111827`), "Save For Later".
- **Bottom Content Tabs:**
  - Tab headers: "Product Details", "About this item", "Other Details", "Specifications", "Disclaimer".
  - Tab panels with comprehensive specification tables (Display, Camera, Processor, Battery, Connectivity).

---

## 4. Store Locator (`/store-locator`)
- **Header:** "Discover Our Store Locator List in Cities".
- **Controls:** City filter dropdown, "Search stores here" input.
- **Layout:** Split view (Store Cards List on left, Interactive Map on right).
- **Store Cards:** Store name, full physical address, contact phone, store hours ("Open 10:00 AM - 9:00 PM"), "Get Directions" Google Maps CTA.

---

## 5. Contact Us (`/contact-us`)
- **Header:** "Contact Us" with breadcrumbs.
- **Layout:** Office contact cards (Address, Mobile, WhatsApp, Email) + Contact inquiry form (Name, Email, Mobile, Subject, Message, Submit button).

---

## 6. Policy & CMS Pages (`/cms/[slug]`)
- **Container:** Centered reader container (`max-w-4xl mx-auto py-10 px-4`).
- **Typography:** Clean hierarchical prose (`h1`, `h2`, `p`, `ul`) with structured legal and customer service clauses.
