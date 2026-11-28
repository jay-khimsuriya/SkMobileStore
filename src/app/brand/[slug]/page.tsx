"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { SlidersHorizontal, ChevronRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/common/ProductCard";
import { PRODUCTS_CATALOG, BRAND_LOGOS } from "@/data/reference-data";

export default function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const brandInfo =
    BRAND_LOGOS.find((b) => b.slug.toLowerCase() === slug.toLowerCase()) || {
      name: slug.charAt(0).toUpperCase() + slug.slice(1),
      slug: slug,
      image: "",
    };

  const [sortBy, setSortBy] = useState("featured");

  // Get products for this brand (case insensitive match)
  let products = PRODUCTS_CATALOG.filter(
    (p) =>
      p.brand.toLowerCase() === brandInfo.name.toLowerCase() ||
      p.brand.toLowerCase() === slug.toLowerCase()
  );

  // If specific brand has few items in mock, include matching brand products
  if (products.length === 0) {
    products = PRODUCTS_CATALOG.slice(0, 8);
  }

  if (sortBy === "price-low") {
    products.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    products.sort((a, b) => b.price - a.price);
  } else if (sortBy === "discount") {
    products.sort((a, b) => b.discount - a.discount);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-4">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-electronics-primary">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/category/smart-mobile" className="hover:text-electronics-primary">
            Brand
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900">{brandInfo.name}</span>
        </nav>

        {/* Brand Header Banner */}
        <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="text-xs font-bold text-electronics-primary uppercase tracking-wider">
              100% Authorized Retailer
            </span>
            <h1 className="text-3xl font-black mt-1">{brandInfo.name} Store</h1>
            <p className="text-xs text-gray-400 mt-1">
              Explore official {brandInfo.name} smartphones, tablets, and original accessories with manufacturer warranty.
            </p>
          </div>
          {brandInfo.image && (
            <div className="bg-white rounded-xl p-3 shadow-md max-w-[140px] flex items-center justify-center">
              <img src={brandInfo.image} alt={brandInfo.name} className="max-h-8 object-contain" />
            </div>
          )}
        </div>

        {/* Top Controls */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-200 mb-6">
          <p className="text-xs text-gray-500">
            Showing <strong>{products.length}</strong> official {brandInfo.name} devices
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 font-medium">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-electronics-primary"
            >
              <option value="featured">Featured / Best Seller</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Biggest Discount (% Off)</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
