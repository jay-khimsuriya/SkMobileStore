"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/common/ProductCard";
import { Product } from "@/data/reference-data";

interface BrandShelfProps {
  brandName: string;
  brandSlug: string;
  bannerImage: string;
  bannerLink?: string;
  products: Product[];
}

export default function BrandShelf({
  brandName,
  brandSlug,
  bannerImage,
  bannerLink = `/brand/${brandSlug}`,
  products,
}: BrandShelfProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full my-6">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg md:text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
          <span>{brandName}</span>
          <span className="text-xs font-semibold text-gray-400">Featured Showcase</span>
        </h2>
        <div className="flex items-center gap-2">
          <Link
            href={bannerLink}
            className="text-xs font-bold text-electronics-primary hover:underline"
          >
            View All {brandName}
          </Link>
          <div className="hidden sm:flex items-center gap-1 ml-2">
            <button
              onClick={scrollLeft}
              className="w-7 h-7 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollRight}
              className="w-7 h-7 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Vertical Banner (25%) + Right Products Carousel (75%) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
        {/* Left Feature Banner */}
        <div className="lg:col-span-1 rounded-2xl overflow-hidden shadow-sm relative group bg-gradient-to-br from-gray-900 to-black flex-shrink-0">
          <Link href={bannerLink} className="block w-full h-full">
            <img
              src={bannerImage}
              alt={`${brandName} promotion`}
              className="w-full h-full object-cover min-h-[160px] lg:min-h-[380px] transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1616469829941-c7200edec809?w=600&auto=format&fit=crop&q=60";
              }}
            />
          </Link>
        </div>

        {/* Right Product Cards Horizontal Carousel */}
        <div className="lg:col-span-3 relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1 snap-x snap-mandatory"
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="w-[165px] sm:w-[195px] md:w-[220px] lg:w-[235px] flex-shrink-0 flex snap-start"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
