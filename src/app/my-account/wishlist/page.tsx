"use client";

import React from "react";
import Link from "next/link";
import { Heart, ChevronRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/common/ProductCard";
import { PRODUCTS_CATALOG } from "@/data/reference-data";

export default function WishlistPage() {
  const wishlistProducts = PRODUCTS_CATALOG.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-electronics-primary">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900">My Wishlist</span>
        </nav>

        <h1 className="text-2xl font-black text-gray-900 mb-1">My Saved Wishlist</h1>
        <p className="text-xs text-gray-500 mb-6">Items you have saved for future purchases.</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {wishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
