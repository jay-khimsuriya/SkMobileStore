"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Scale, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/data/reference-data";

export default function ProductCard({ product }: { product: Product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isCompared, setIsCompared] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  return (
    <div className="group relative bg-white border border-gray-200 rounded-xl p-3 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-blue-200 hover:-translate-y-1">
      {/* Top Tag & Actions */}
      <div className="flex items-center justify-between gap-1 mb-2">
        {product.discount > 0 ? (
          <span className="bg-[#F97316] text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
            {product.discount}% OFF
          </span>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsCompared(!isCompared)}
            title="Add to compare"
            className={`p-1.5 rounded-full text-xs transition-colors ${
              isCompared ? "text-electronics-primary bg-blue-50" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            title="Wishlist"
            className={`p-1.5 rounded-full text-xs transition-colors ${
              isWishlisted ? "text-electronics-primary bg-blue-50" : "text-gray-400 hover:text-electronics-primary"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>

      {/* Product Image */}
      <Link href={`/product/${product.slug}`} className="block relative aspect-square w-full overflow-hidden mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&auto=format&fit=crop&q=60";
          }}
        />
      </Link>

      {/* Product Information */}
      <div className="flex-1 flex flex-col">
        {/* Brand / Category */}
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
          {product.brand}
        </span>

        {/* Product Title (2-line clamped) */}
        <Link
          href={`/product/${product.slug}`}
          className="text-xs font-semibold text-gray-900 group-hover:text-electronics-primary transition-colors line-clamp-2 min-h-[32px] mb-2"
        >
          {product.name}
        </Link>

        {/* Spec Badges */}
        {product.specs && (
          <div className="flex flex-wrap gap-1 mb-2">
            {product.specs.ram && (
              <span className="text-[10px] font-medium bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                {product.specs.ram}
              </span>
            )}
            {product.specs.storage && (
              <span className="text-[10px] font-medium bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                {product.specs.storage}
              </span>
            )}
          </div>
        )}

        {/* Price & MRP Block */}
        <div className="mt-auto pt-2 border-t border-gray-100 flex items-baseline justify-between gap-1">
          <div>
            <div className="text-sm font-black text-gray-900 group-hover:text-electronics-primary transition-colors">
              ₹{product.price.toLocaleString("en-IN")}
            </div>
            {product.mrp > product.price && (
              <div className="text-[11px] text-gray-400 line-through">
                MRP ₹{product.mrp.toLocaleString("en-IN")}
              </div>
            )}
          </div>

          {/* Quick Add to Cart Button */}
          <button
            onClick={() => {
              setIsAddedToCart(true);
              setTimeout(() => setIsAddedToCart(false), 2000);
            }}
            className={`p-2 rounded-lg text-xs font-bold transition-all ${
              isAddedToCart
                ? "bg-[#16A34A] text-white"
                : "bg-blue-50 hover:bg-electronics-primary text-electronics-primary hover:text-white"
            }`}
            title="Add to Cart"
          >
            {isAddedToCart ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
