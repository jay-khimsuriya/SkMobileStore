"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ShoppingBag,
  Zap,
  Heart,
  Scale,
  MapPin,
  Check,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/common/ProductCard";
import { PRODUCTS_CATALOG } from "@/data/reference-data";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const product =
    PRODUCTS_CATALOG.find((p) => p.slug === slug) || PRODUCTS_CATALOG[0];

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedStorage, setSelectedStorage] = useState(product.specs.storage || "256 GB");
  const [selectedColor, setSelectedColor] = useState(product.specs.color || "Default");
  const [pincode, setPincode] = useState("360005");
  const [checkedDelivery, setCheckedDelivery] = useState(true);
  const [activeTab, setActiveTab] = useState("specs");
  const [isAdded, setIsAdded] = useState(false);

  // Gallery images list
  const gallery = [
    product.image,
    "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6941764485228_2.webp",
    "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6941764485228_3.webp",
    "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6941764485228_4.webp",
  ];

  const relatedProducts = PRODUCTS_CATALOG.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-4">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-electronics-primary">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/category/smart-mobile" className="hover:text-electronics-primary">
            Smart Mobile
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/brand/${product.brand.toLowerCase()}`} className="hover:text-electronics-primary">
            {product.brand}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900 truncate max-w-xs">{product.name}</span>
        </nav>

        {/* 2-Column Product Showcase Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-12">
          {/* Left Gallery Column */}
          <div className="flex flex-col-reverse md:flex-row gap-4 items-start sticky top-24">
            {/* Thumbnail Strip */}
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible no-scrollbar w-full md:w-20 flex-shrink-0">
              {gallery.map((imgUrl, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`w-16 h-16 rounded-xl border-2 p-1 bg-white overflow-hidden transition-all ${
                    selectedImage === imgUrl
                      ? "border-electronics-primary shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>

            {/* Main Image Display with Aspect Square */}
            <div className="flex-1 w-full bg-gray-50 rounded-2xl border border-gray-200 p-6 relative overflow-hidden flex items-center justify-center aspect-square">
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 bg-[#F97316] text-white text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider z-10">
                  {product.discount}% OFF
                </span>
              )}
              <img
                src={selectedImage}
                alt={product.name}
                className="max-h-[380px] max-w-full object-contain transition-transform duration-300 hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&auto=format&fit=crop&q=80";
                }}
              />
            </div>
          </div>

          {/* Right Product Details Column */}
          <div className="space-y-5">
            {/* Brand & Title */}
            <div>
              <Link
                href={`/brand/${product.brand.toLowerCase()}`}
                className="text-xs font-extrabold uppercase tracking-wider text-electronics-primary hover:underline"
              >
                {product.brand} Official Store
              </Link>
              <h1 className="text-xl sm:text-2xl font-black text-gray-900 mt-1 leading-snug">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1 bg-green-700 text-white text-xs font-bold px-2 py-0.5 rounded">
                  <span>{product.rating || 4.7}</span>
                  <Star className="w-3 h-3 fill-current" />
                </div>
                <span className="text-xs text-gray-500">
                  ({product.ratingCount || 142} Ratings & Reviews)
                </span>
                <span className="text-gray-300">•</span>
                <span className="text-xs font-bold text-green-600">In Stock</span>
              </div>
            </div>

            {/* Price Block */}
            <div className="p-4 bg-orange-50/50 border border-orange-100 rounded-2xl">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-gray-900">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {product.mrp > product.price && (
                  <span className="text-sm text-gray-400 line-through">
                    MRP ₹{product.mrp.toLocaleString("en-IN")}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="text-sm font-extrabold text-[#F97316]">
                    Save ₹{(product.mrp - product.price).toLocaleString("en-IN")} ({product.discount}%)
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-500 mt-1">Inclusive of all taxes. Free 30-min express delivery.</p>
            </div>

            {/* Storage Variants */}
            <div>
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-2">
                Internal Storage: <strong className="text-gray-900">{selectedStorage}</strong>
              </span>
              <div className="flex gap-2">
                {["128 GB", "256 GB", "512 GB"].map((storage) => (
                  <button
                    key={storage}
                    onClick={() => setSelectedStorage(storage)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                      selectedStorage === storage
                        ? "border-electronics-primary bg-orange-50 text-electronics-primary"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    {storage}
                  </button>
                ))}
              </div>
            </div>

            {/* Colour Variants */}
            <div>
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider block mb-2">
                Colour: <strong className="text-gray-900">{selectedColor}</strong>
              </span>
              <div className="flex gap-2">
                {[product.specs.color || "Phantom Black", "Starlight Silver", "Deep Blue"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      selectedColor === c
                        ? "border-electronics-primary bg-gray-900 text-white font-bold"
                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Pincode Checker */}
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-2">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-electronics-primary" />
                Check Delivery & Store Pickup
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode"
                  className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-xs text-gray-900 focus:outline-none focus:border-electronics-primary"
                />
                <button
                  onClick={() => setCheckedDelivery(true)}
                  className="bg-neutral-900 hover:bg-black text-white px-4 py-1.5 rounded-lg text-xs font-bold"
                >
                  Check
                </button>
              </div>
              {checkedDelivery && (
                <div className="text-xs text-green-700 font-semibold flex items-center gap-1 mt-1">
                  <Check className="w-3.5 h-3.5 text-green-600" />
                  <span>30-Min Delivery Available from nearest store in {pincode}!</span>
                </div>
              )}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  setIsAdded(true);
                  setTimeout(() => setIsAdded(false), 2000);
                }}
                className={`flex-1 py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                  isAdded
                    ? "bg-green-600 text-white shadow-green-600/20"
                    : "bg-electronics-primary hover:bg-electronics-hover text-white shadow-orange-500/25"
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{isAdded ? "ADDED TO CART!" : "ADD TO CART"}</span>
              </button>
              <button className="flex-1 py-3.5 rounded-xl font-black text-sm bg-neutral-900 hover:bg-black text-white flex items-center justify-center gap-2 transition-colors">
                <Zap className="w-5 h-5 text-amber-400" />
                <span>BUY NOW</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Specification Tabs */}
        <div className="border-t border-gray-200 pt-8 mb-12">
          {/* Tab Navigation */}
          <div className="flex gap-2 border-b border-gray-200 overflow-x-auto no-scrollbar">
            {[
              { id: "specs", label: "Specifications" },
              { id: "details", label: "Product Details" },
              { id: "about", label: "About this item" },
              { id: "disclaimer", label: "Warranty & Disclaimer" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-5 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-electronics-primary text-electronics-primary"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-6">
            {activeTab === "specs" && (
              <div className="max-w-2xl divide-y divide-gray-100 text-xs">
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">Brand</span>
                  <span className="font-bold text-gray-900">{product.brand}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">Model Name</span>
                  <span className="font-bold text-gray-900">{product.name}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">RAM</span>
                  <span className="font-bold text-gray-900">{product.specs.ram || "8 GB"}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">Internal Storage</span>
                  <span className="font-bold text-gray-900">{selectedStorage}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">Processor</span>
                  <span className="font-bold text-gray-900">{product.specs.processor || "Octa-Core 5G"}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">Primary Camera</span>
                  <span className="font-bold text-gray-900">{product.specs.camera || "50MP Triple Camera"}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-gray-500">Battery</span>
                  <span className="font-bold text-gray-900">{product.specs.battery || "5000 mAh"}</span>
                </div>
              </div>
            )}

            {activeTab === "details" && (
              <p className="text-xs text-gray-600 leading-relaxed max-w-2xl">
                Experience ultra-fast 5G connectivity and superior display fidelity with the {product.name}. Designed for seamless multitasking, professional photography, and long-lasting all-day battery life. Includes 1-year official brand warranty and guaranteed local service support from Poojara Telecom stores across Gujarat.
              </p>
            )}

            {activeTab === "about" && (
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-600 max-w-2xl">
                <li>100% Original Manufacturer Unit with sealed retail box.</li>
                <li>Official GST Invoice provided with serial number / IMEI registration.</li>
                <li>Eligible for 30-minute doorstep delivery or store pickup in Gujarat.</li>
                <li>7-day replacement guarantee for manufacturing defects.</li>
              </ul>
            )}

            {activeTab === "disclaimer" && (
              <p className="text-xs text-gray-500 leading-relaxed max-w-2xl">
                Product images, specifications, and prices are subject to change without notice. All brand names and trademarks belong to their respective owners. Poojara Telecom is an authorized multi-brand retailer.
              </p>
            )}
          </div>
        </div>

        {/* Related Products Recommendation Carousel */}
        <div className="my-10">
          <h3 className="text-lg font-black text-gray-900 mb-4">Similar Devices You May Like</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
