"use client";

import React, { use } from "react";
import Link from "next/link";
import { ChevronRight, ShieldCheck, FileText, Truck, RotateCcw, Info } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const CMS_CONTENT: Record<
  string,
  { title: string; subtitle: string; icon: any; sections: { heading: string; text: string }[] }
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "How Poojara Telecom protects and manages your personal information",
    icon: ShieldCheck,
    sections: [
      {
        heading: "1. Data Collection & Usage",
        text: "Poojara Telecom collects personal details including customer name, mobile contact, delivery address, and pincode solely for order fulfillment, dispatching 30-minute local deliveries from Gujarat retail stores, and providing warranty documentation.",
      },
      {
        heading: "2. Payment Security",
        text: "We do not store complete debit/credit card or netbanking credentials on our servers. All transactions are securely routed through PCI-DSS compliant payment gateways with bank-grade 256-bit encryption.",
      },
      {
        heading: "3. Communications & Order Updates",
        text: "We notify customers regarding order confirmations, live delivery rider assignment, invoice generation, and service warranty alerts via SMS and WhatsApp.",
      },
    ],
  },
  "terms-and-conditions": {
    title: "Terms and Conditions",
    subtitle: "Rules and terms governing retail orders and online transactions",
    icon: FileText,
    sections: [
      {
        heading: "1. Retail Store Fulfillment",
        text: "Orders placed on Poojara Telecom are fulfilled directly by the nearest authorized Poojara retail branch in Gujarat. Stock availability is verified in real-time.",
      },
      {
        heading: "2. Product Authenticity",
        text: "All items sold are 100% original manufacturer units accompanied by a valid retail GST invoice containing matching device IMEI and serial numbers.",
      },
      {
        heading: "3. Pricing & Offers",
        text: "Prices, instant bank discounts, and promotional exchange bonuses may vary between online catalog and in-store walk-in purchases as per ongoing retail promotional campaigns.",
      },
    ],
  },
  "return-policy": {
    title: "Return & Cancellation Policy",
    subtitle: "Clear guidelines on product replacements and cancellations",
    icon: RotateCcw,
    sections: [
      {
        heading: "1. 7-Day Replacement Policy",
        text: "Products with verifiable out-of-the-box hardware manufacturing defects are eligible for physical replacement within 7 days of delivery, supported by an official brand service center verification report.",
      },
      {
        heading: "2. Sealed Box Condition",
        text: "Returns or exchanges cannot be entertained for change-of-mind once the manufacturer's security seal or tamper seal has been broken by the customer.",
      },
    ],
  },
  "refund-policy": {
    title: "Shipping & Delivery Policy",
    subtitle: "Our 30-minute delivery promise and shipping timeframes",
    icon: Truck,
    sections: [
      {
        heading: "1. 30-Minute Express Store Delivery",
        text: "Express 30-minute delivery applies to confirmed orders within a designated 8km delivery radius of an operational Poojara Telecom store in Gujarat between 10:30 AM and 8:30 PM.",
      },
      {
        heading: "2. Standard Shipping",
        text: "Orders outside the 30-minute hyperlocal delivery zone are dispatched via priority courier partners and delivered within 24 to 48 hours across Gujarat and neighboring regions.",
      },
    ],
  },
  "about-us": {
    title: "About Poojara Telecom",
    subtitle: "Gujarat's trusted mobile retail chain since 1994",
    icon: Info,
    sections: [
      {
        heading: "Our Journey",
        text: "Founded with a vision to deliver genuine technology and reliable customer care, Poojara Telecom has grown into Gujarat's largest multi-brand mobile and electronics retail chain with over 250+ stores.",
      },
      {
        heading: "Authorized Multi-Brand Retailer",
        text: "We partner directly with leading global technology brands including Apple, Samsung, OnePlus, Xiaomi, Vivo, Oppo, Motorola, and Realme to provide authentic products and original manufacturer warranties.",
      },
      {
        heading: "Customer-First Philosophy",
        text: "From live hands-on smartphone demonstrations to 30-minute hyperlocal delivery and post-purchase data migration, our mission is to make mobile technology accessible, transparent, and joyful.",
      },
    ],
  },
  "connect-with-us": {
    title: "Connect With Us",
    subtitle: "Official social media channels and customer community",
    icon: Info,
    sections: [
      {
        heading: "Join Our Online Community",
        text: "Stay updated on the latest smartphone launches, tech unboxings, festive flash sales, and exclusive store opening offers across our social channels.",
      },
      {
        heading: "Official Channels",
        text: "Follow Poojara Telecom on Instagram (@poojaratelecom), Facebook, YouTube, LinkedIn, and WhatsApp for verified news and contests.",
      },
    ],
  },
};

export default function CMSPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const content = CMS_CONTENT[slug] || {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    subtitle: "Official Poojara Telecom Information",
    icon: FileText,
    sections: [
      {
        heading: "Information",
        text: "This document outlines the standard retail guidelines and operational policies of Poojara Telecom Pvt. Ltd.",
      },
    ],
  };

  const Icon = content.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-electronics-primary">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900">{content.title}</span>
        </nav>

        {/* Header Block */}
        <div className="border-b border-gray-200 pb-6 mb-8 flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-electronics-primary flex-shrink-0">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">{content.title}</h1>
            <p className="text-xs text-gray-500 mt-1">{content.subtitle}</p>
          </div>
        </div>

        {/* Policy Content Sections */}
        <div className="space-y-8 text-xs text-gray-700 leading-relaxed">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="bg-gray-50/60 border border-gray-200/80 rounded-2xl p-6">
              <h3 className="font-black text-sm text-gray-900 mb-2">{sec.heading}</h3>
              <p className="text-gray-600 leading-relaxed">{sec.text}</p>
            </div>
          ))}
        </div>

        {/* Assistance Box */}
        <div className="mt-12 p-6 rounded-2xl bg-neutral-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-sm text-white">Have questions regarding this policy?</h4>
            <p className="text-xs text-gray-400 mt-0.5">Our compliance and customer team is happy to assist.</p>
          </div>
          <Link
            href="/contact-us"
            className="bg-electronics-primary hover:bg-electronics-hover text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors"
          >
            Contact Customer Support
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
