# SK Mobile Store – E-Commerce Platform

A high-performance e-commerce public web application built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**.

The homepage visual architecture, 26-section composition, category taxonomy, sticky navigation, and interactive patterns are reverse-engineered and replicated from [Poojara Telecom](https://www.poojaratele.com/) as a reference foundation.

## 🚀 Key Features

- **2-Tier Header & Sticky Navigation:** Top utility bar with express delivery location selector, global search with instant thumbnail/price auto-suggestions, and sticky category bar (`shadow-lg`).
- **Interactive Multi-Level Mega-Menu:** "All Categories" dropdown featuring full taxonomy hierarchy and category quick links.
- **26 Content Sections in Reference Order:**
  - Hero mega banners, secondary promo strips, interactive carousels.
  - Multi-column category grids (5-column, 4-column, 2-column split banners).
  - Continuous deals slider and "Shop By Price" segmentation tiers.
  - 6 dedicated Brand Shelves (OnePlus, Redmi, Motorola, Tecno, Infinix, Vivo) featuring brand banners and touch-swipe product carousels with Indian Rupee formatting, discounts, and specs.
  - "Shop By Categories" circular avatar navigation.
  - "Shop By Brands" 19-partner authorized logo marquee.
- **Global Mega Footer & Trust Badges:** 4-pillar trust badge bar ("30-Min Delivery", "100% Genuine", "Expert Support", "Easy Exchange"), 5-column mega footer, and bottom legal bar.
- **Floating Controls:** One-tap WhatsApp chat (`https://wa.link/5qjjit`) and dynamic scroll-to-top button.
- **Fully Responsive:** Tested across Desktop (1440px), Laptop (1280px), Tablet (768px), and Mobile (390px, 360px).

## 🛠️ Tech Stack

- **Framework:** Next.js 15.5 (App Router, React 19)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Language:** TypeScript

## 📦 Getting Started

### Installation

```bash
pnpm install
```

### Running Locally

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server on port 3005
pnpm start -p 3005
```

Open [http://localhost:3005](http://localhost:3005) in your browser.

## 📑 Reference Audit Documentation

Comprehensive reverse-engineering reports and verification audits can be found in the [`/reference-audit/`](./reference-audit) directory:
- `AUDIT_REPORT.md` – Full architectural reverse-engineering report.
- `INDEPENDENT_HOMEPAGE_VERIFICATION.md` – Verification audit across 5 viewports with defect logs and fidelity assessment.
- `SK_MOBILE_DESIGN_MAPPING.md` – Section-by-section strategic design mapping plan.
