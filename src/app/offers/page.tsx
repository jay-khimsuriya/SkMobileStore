"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ChevronRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/common/ProductCard";
import { PRODUCTS_CATALOG } from "@/data/reference-data";

export default function OffersPage() {
  const deals = PRODUCTS_CATALOG.filter((p) => p.discount >= 15);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-electronics-primary">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900">Exclusive Offers</span>
        </nav>

        {/* Promo Hero */}
        <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Limited Time Deals
            </span>
            <h1 className="text-3xl font-black mt-2">Special Discounts & Cashback Offers</h1>
            <p className="text-xs text-orange-100 mt-1 max-w-lg">
              Up to 48% off on latest 5G smartphones, smart accessories, and electronics with instant bank discounts!
            </p>
          </div>
          <Sparkles className="w-16 h-16 text-yellow-300 opacity-80" />
        </div>

        <h2 className="text-lg font-black text-gray-900 mb-4">Biggest Price Drops ({deals.length} items)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {deals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
