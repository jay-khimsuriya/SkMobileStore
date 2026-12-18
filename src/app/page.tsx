"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MessageCircle,
  ArrowUp,
  ChevronRight,
  Smartphone,
  Headphones,
  Laptop,
  Wrench,
  RefreshCw,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/common/ProductCard";
import { PRODUCTS_CATALOG } from "@/data/reference-data";

export default function HomePage() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Curated products for the 3 product-based sections
  const secondHandPhones = PRODUCTS_CATALOG.slice(0, 6);
  const accessoriesProducts = PRODUCTS_CATALOG.slice(6, 12);
  const laptopProducts = PRODUCTS_CATALOG.slice(12, 16);

  const coreCategories = [
    {
      name: "Second Hand Phones",
      slug: "second-hand-phones",
      desc: "Certified pre-owned smartphones with warranty",
      icon: Smartphone,
      badge: "Best Value",
      badgeColor: "bg-[#F97316]",
    },
    {
      name: "Accessories",
      slug: "accessories",
      desc: "AirPods, chargers, powerbanks & cases",
      icon: Headphones,
      badge: "Top Deals",
      badgeColor: "bg-[#1565C0]",
    },
    {
      name: "Laptops",
      slug: "laptops",
      desc: "MacBooks, business & gaming laptops",
      icon: Laptop,
      badge: "In Stock",
      badgeColor: "bg-[#16A34A]",
    },
    {
      name: "Mobile Repair",
      slug: "mobile-repair",
      desc: "Screen, battery & chip-level expert repair",
      icon: Wrench,
      badge: "Same Day",
      badgeColor: "bg-[#171717]",
    },
    {
      name: "Mobile Buy Back",
      slug: "mobile-buy-back",
      desc: "Sell your old phone for instant cash",
      icon: RefreshCw,
      badge: "Instant Quote",
      badgeColor: "bg-[#16A34A]",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 2-Tier Sticky Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 w-full xxl:max-w-[1440px] 2xl:max-w-[1440px] xl:max-w-[1320px] lg:max-w-[1200px] md:max-w-[960px] sm:max-w-[1150px] mx-auto px-2 sm:px-4 lg:px-0">
        {/* ========================================================= */}
        {/* SECTION 01: HERO MEGA BANNER                              */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-4 mb-2">
          <Link href="/category/second-hand-phones" className="block relative w-full aspect-[1600/664] overflow-hidden">
            <img
              src="/images/banners/sk_mobile_hero_banner.webp"
              alt="SK Mobile - Premium Phones & Service"
              className="w-full h-full object-contain sm:object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "/images/banners/sk_mobile_hero_banner.jpg";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 02: OUR 5 CORE SERVICES & CATEGORIES              */}
        {/* ========================================================= */}
        <section className="w-full my-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#171717] tracking-tight">
                Explore SK Mobile
              </h2>
              <p className="text-xs text-gray-500">
                Focused on what you need — Second Hand Phones, Accessories, Laptops, Repair &amp; Buy Back
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {coreCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="group relative bg-white border border-gray-200 hover:border-[#1565C0] rounded-xl p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1565C0] group-hover:bg-[#1565C0] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`${cat.badgeColor} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}>
                      {cat.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#171717] group-hover:text-[#1565C0] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-gray-100 flex items-center text-[11px] font-bold text-[#1565C0]">
                    <span>Explore</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 03: SECOND HAND PHONES                            */}
        {/* ========================================================= */}
        <section className="w-full my-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#171717] tracking-tight">
                Second Hand Phones
              </h2>
              <p className="text-xs text-gray-500">
                Quality-checked pre-owned smartphones with warranty
              </p>
            </div>
            <Link
              href="/category/second-hand-phones"
              className="text-xs font-bold text-[#1565C0] hover:underline flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {secondHandPhones.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 04: ACCESSORIES                                   */}
        {/* ========================================================= */}
        <section className="w-full my-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#171717] tracking-tight">
                Accessories
              </h2>
              <p className="text-xs text-gray-500">
                Earbuds, fast chargers, powerbanks, smartwatches &amp; more
              </p>
            </div>
            <Link
              href="/category/accessories"
              className="text-xs font-bold text-[#1565C0] hover:underline flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {accessoriesProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 05: LAPTOPS                                       */}
        {/* ========================================================= */}
        <section className="w-full my-8">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-[#171717] tracking-tight">
                Laptops
              </h2>
              <p className="text-xs text-gray-500">
                MacBooks, business &amp; performance laptops at best prices
              </p>
            </div>
            <Link
              href="/category/laptops"
              className="text-xs font-bold text-[#1565C0] hover:underline flex items-center gap-1"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {laptopProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 06: MOBILE REPAIR & MOBILE BUY BACK               */}
        {/* ========================================================= */}
        <section className="w-full my-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mobile Repair Card */}
            <div className="bg-[#171717] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between border-t-4 border-[#1565C0] shadow-sm">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#1565C0] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  <Wrench className="w-3.5 h-3.5" />
                  Mobile Repair
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
                  Fast &amp; Reliable Mobile Repairing
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5">
                  Broken display, weak battery, charging issue, or motherboard repair? Get expert doorstep or in-store service with genuine parts.
                </p>
                <ul className="space-y-2 text-xs text-gray-300 mb-6">
                  <li className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                    <span>Same-day express repair for most models</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                    <span>100% genuine spare parts with service warranty</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/category/mobile-repair"
                  className="bg-[#1565C0] hover:bg-[#0D47A1] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  Book a Repair <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.link/5qjjit"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#16A34A] hover:bg-[#15803d] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Repair Desk
                </a>
              </div>
            </div>

            {/* Mobile Buy Back Card */}
            <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between border-t-4 border-[#F97316] shadow-sm">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#F97316] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Mobile Buy Back
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#171717] tracking-tight mb-2">
                  Sell Your Old Phone for Instant Cash
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                  Upgrade smarter! Get the highest buyback value for your used smartphone with instant evaluation and on-the-spot payment.
                </p>
                <ul className="space-y-2 text-xs text-gray-700 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                    <span>Best market price guaranteed for used phones</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                    <span>Instant cash or UPI transfer / exchange bonus</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/category/mobile-buy-back"
                  className="bg-[#171717] hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  Check Buyback Value <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.link/5qjjit"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#16A34A] hover:bg-[#15803d] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  Get Instant Quote
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Controls */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-neutral-900 hover:bg-black text-white shadow-lg flex items-center justify-center transition-all animate-in fade-in"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
        <a
          href="https://wa.link/5qjjit"
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-[#16A34A] hover:bg-[#15803d] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-110"
          aria-label="WhatsApp Support"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* Global Mega Footer */}
      <Footer />
    </div>
  );
}
