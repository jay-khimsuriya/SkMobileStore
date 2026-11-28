"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { SlidersHorizontal, ChevronRight, Check } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/common/ProductCard";
import { PRODUCTS_CATALOG, NAVIGATION_CATEGORIES } from "@/data/reference-data";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const currentCategory =
    NAVIGATION_CATEGORIES.find((c) => c.slug === slug) || {
      id: slug,
      title: slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      slug: slug,
    };

  // State for interactive filters
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRAM, setSelectedRAM] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleRAM = (ram: string) => {
    setSelectedRAM((prev) =>
      prev.includes(ram) ? prev.filter((r) => r !== ram) : [...prev, ram]
    );
  };

  // Filter products
  let filtered = PRODUCTS_CATALOG.filter((p) => {
    if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
    if (selectedRAM.length > 0 && (!p.specs.ram || !selectedRAM.includes(p.specs.ram))) return false;
    if (inStockOnly && !p.inStock) return false;
    return true;
  });

  // Sort
  if (sortBy === "price-low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "discount") {
    filtered.sort((a, b) => b.discount - a.discount);
  }

  const allBrands = Array.from(new Set(PRODUCTS_CATALOG.map((p) => p.brand)));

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
            Category
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900">{currentCategory.title}</span>
        </nav>

        {/* Top Header: Title & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200 mb-6">
          <div>
            <h1 className="text-2xl font-black text-gray-900">{currentCategory.title}</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Showing {filtered.length} products with 30-min delivery
            </p>
          </div>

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

        {/* 2-Column Layout: Left Filter Sidebar + Right Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-1 bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <span className="text-sm font-black text-gray-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-electronics-primary" />
                Filters
              </span>
              {(selectedBrands.length > 0 || selectedRAM.length > 0 || inStockOnly) && (
                <button
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedRAM([]);
                    setInStockOnly(false);
                  }}
                  className="text-xs text-electronics-primary font-bold hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Brands Filter */}
            <div>
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2.5">
                Brands
              </h4>
              <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                {allBrands.map((b) => (
                  <label
                    key={b}
                    className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-black py-0.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() => toggleBrand(b)}
                      className="w-4 h-4 rounded text-electronics-primary accent-electronics-primary"
                    />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* RAM Filter */}
            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2.5">
                RAM
              </h4>
              <div className="space-y-1.5">
                {["4 GB", "6 GB", "8 GB", "12 GB", "16 GB"].map((ram) => (
                  <label
                    key={ram}
                    className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-black py-0.5"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRAM.includes(ram)}
                      onChange={() => toggleRAM(ram)}
                      className="w-4 h-4 rounded text-electronics-primary accent-electronics-primary"
                    />
                    <span>{ram}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Availability Filter */}
            <div className="pt-4 border-t border-gray-200">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-electronics-primary accent-electronics-primary"
                />
                <span>Exclude Out of Stock</span>
              </label>
            </div>
          </aside>

          {/* Right Products Grid */}
          <div className="lg:col-span-3">
            {filtered.length === 0 ? (
              <div className="py-16 text-center border-2 border-dashed border-gray-200 rounded-2xl">
                <p className="text-gray-500 text-sm">No products matched the selected filters.</p>
                <button
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedRAM([]);
                    setInStockOnly(false);
                  }}
                  className="mt-3 text-xs font-bold text-electronics-primary underline"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
