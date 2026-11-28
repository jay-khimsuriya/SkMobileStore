"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Phone,
  Store,
  Clock,
} from "lucide-react";
import { NAVIGATION_CATEGORIES, PRODUCTS_CATALOG } from "@/data/reference-data";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPincodeModalOpen, setIsPincodeModalOpen] = useState(false);
  const [pincode, setPincode] = useState("360005");
  const [tempPincode, setTempPincode] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAllCategoriesOpen, setIsAllCategoriesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS_CATALOG.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <>
      {/* Tier 1: Top Utility Header */}
      <header className="w-full bg-white z-30 transition-all duration-300">
        <div className="max-w-[1320px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4">
          {/* Left: Mobile Toggle & Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-1.5 text-gray-800 hover:text-electronics-primary focus:outline-none"
              aria-label="Open Navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="inline-flex items-center focus:outline-none flex-shrink-0">
              <img
                src="/images/logo/sk-mobile-logo.png"
                alt="SK Mobile"
                className="max-h-[48px] w-auto object-contain"
              />
            </Link>
          </div>

          {/* Delivery Location Selector */}
          <button
            onClick={() => setIsPincodeModalOpen(true)}
            className="hidden xl:flex items-center gap-2 text-left py-1 px-2.5 rounded hover:bg-blue-50/60 transition-colors"
          >
            <MapPin className="w-4 h-4 text-electronics-primary flex-shrink-0" />
            <div className="text-xs">
              <span className="text-electronics-primary font-semibold block leading-tight">Delivery to</span>
              <span className="font-extrabold text-electronics-secondary block leading-tight">{pincode}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>

          {/* Centered Global Search Bar */}
          <div className="relative flex-1 max-w-[480px] hidden md:block">
            <div className="w-full flex items-center bg-[#F3F4F6] rounded-[5px] border border-[#9ea29e] focus-within:border-electronics-primary overflow-hidden h-[42px]">
              <input
                type="text"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="w-full bg-transparent px-3 text-xs text-gray-800 placeholder-gray-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1.5 text-gray-400 hover:text-gray-600 focus:outline-none"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                className="bg-electronics-primary hover:bg-electronics-hover text-white h-full px-4 flex items-center justify-center transition-colors flex-shrink-0"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>

            {/* Instant Search Suggestions */}
            {isSearchFocused && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-2xl py-2 z-50">
                <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Suggested Products
                </div>
                {searchResults.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 transition-colors"
                  >
                    <img src={product.image} alt={product.name} className="w-9 h-9 object-contain" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-gray-900 truncate">{product.name}</div>
                      <div className="text-xs font-bold text-electronics-primary">
                        ₹{product.price.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Utilities: Store Locator, Profile, Cart */}
          <div className="flex items-center gap-2 sm:gap-5">
            {/* Store Locator */}
            <Link
              href="/store-locator"
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-gray-800 hover:text-electronics-primary transition-colors"
            >
              <Store className="w-4 h-4 text-electronics-primary" />
              <span>Store locator</span>
            </Link>

            {/* Profile Dropdown */}
            <div className="relative group">
              <Link
                href="/signin"
                className="flex items-center gap-1.5 text-xs font-semibold text-gray-800 hover:text-electronics-primary transition-colors py-1"
              >
                <User className="w-4 h-4 text-gray-700 group-hover:text-electronics-primary" />
                <span className="hidden sm:inline">Profile</span>
              </Link>
              <div className="absolute right-0 top-full hidden group-hover:block w-48 bg-white border border-gray-200 rounded-lg shadow-xl py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-[11px] text-gray-500">Welcome</p>
                  <Link href="/signin" className="text-xs font-bold text-electronics-primary hover:underline">
                    Login / Sign Up
                  </Link>
                </div>
                <Link href="/my-account/orders" className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50">
                  My Orders
                </Link>
                <Link href="/my-account/wishlist" className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50">
                  Wishlist
                </Link>
                <Link href="/store-locator" className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50">
                  Nearest Store
                </Link>
                <Link href="/contact-us" className="block px-4 py-2 text-xs text-gray-700 hover:bg-gray-50">
                  Contact Support
                </Link>
              </div>
            </div>

            {/* My Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 text-xs font-bold text-gray-900 hover:text-electronics-primary transition-colors"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-gray-800" />
                <span className="absolute -top-1 -right-1 bg-electronics-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  0
                </span>
              </div>
              <span className="hidden sm:inline">My Cart</span>
            </button>
          </div>
        </div>

        {/* Mobile Search & Location Strip (visible on mobile < md) */}
        <div className="md:hidden px-4 pb-2.5 space-y-2 bg-white border-b border-gray-100">
          <div className="relative w-full">
            <div className="w-full flex items-center bg-[#F3F4F6] rounded-[5px] border border-[#9ea29e] overflow-hidden h-[38px]">
              <input
                type="text"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="w-full bg-transparent px-3 text-xs text-gray-800 placeholder-gray-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                className="bg-electronics-primary text-white h-full px-3.5 flex items-center justify-center flex-shrink-0"
                aria-label="Search"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <button
            onClick={() => setIsPincodeModalOpen(true)}
            className="w-full flex items-center justify-between text-xs py-1.5 px-2.5 rounded bg-blue-50/80 border border-blue-100 text-gray-800"
          >
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-electronics-primary" />
              <span className="text-gray-600">Deliver to:</span>
              <strong className="text-electronics-secondary">{pincode}</strong>
              <span className="text-[10px] bg-green-100 text-[#16A34A] px-1.5 py-0.2 rounded font-semibold ml-1">30-Min</span>
            </div>
            <span className="text-[11px] text-electronics-primary font-bold">Change</span>
          </button>
        </div>
      </header>

      {/* Tier 2: Category Navigation Bar (Sticky with shadow elevation) */}
      <div
        id="siteHeader"
        className={`w-full bg-white border-y border-[#ebebeb] transition-all duration-300 ${
          isScrolled ? "sticky top-0 z-30 shadow-lg" : ""
        }`}
      >
        <div className="max-w-[1320px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[52px] flex items-center justify-between">
          {/* "All Categories" Dropdown */}
          <div 
            className="relative flex-shrink-0 border-r border-[#ebebeb] pr-6 mr-6"
            onMouseEnter={() => setIsAllCategoriesOpen(true)}
            onMouseLeave={() => setIsAllCategoriesOpen(false)}
          >
            <button
              onClick={() => setIsAllCategoriesOpen(!isAllCategoriesOpen)}
              className="flex items-center gap-3 text-[14px] xl:text-[15px] font-[600] text-black hover:text-electronics-primary transition-colors py-2"
              aria-expanded={isAllCategoriesOpen}
            >
              <span>All Categories</span>
              <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${isAllCategoriesOpen ? "rotate-180" : ""}`} />
            </button>

            {isAllCategoriesOpen && (
              <div
                className="absolute left-0 top-full mt-0 w-[720px] max-w-[90vw] bg-white border border-gray-200 rounded-b-lg shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 grid grid-cols-3 gap-4"
              >
                {NAVIGATION_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <Link
                      href={`/category/${cat.slug}`}
                      onClick={() => setIsAllCategoriesOpen(false)}
                      className="block text-xs font-bold text-gray-900 hover:text-electronics-primary border-b border-gray-100 pb-1"
                    >
                      {cat.title}
                    </Link>
                    {cat.subcategories && (
                      <div className="space-y-1 pt-1">
                        {cat.subcategories.slice(0, 4).map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/category/${sub.slug}`}
                            onClick={() => setIsAllCategoriesOpen(false)}
                            className="block text-[11px] text-gray-600 hover:text-electronics-primary hover:translate-x-0.5 transition-all"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Horizontal Category Taxonomy Links */}
          <nav className="flex-1 flex items-center gap-6 xl:gap-8 overflow-x-auto no-scrollbar py-1">
            <Link
              href="/category/smart-mobile"
              className="flex items-center gap-1.5 whitespace-nowrap text-[13px] xl:text-[14px] font-[600] text-black hover:text-electronics-primary transition-colors"
            >
              <span>Smart Mobile</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </Link>
            <Link
              href="/category/ipad-tablets-and-laptops"
              className="whitespace-nowrap text-[13px] xl:text-[14px] font-[600] text-black hover:text-electronics-primary transition-colors"
            >
              Ipad, Tablets & Laptops
            </Link>
            <Link
              href="/category/accessories"
              className="flex items-center gap-1.5 whitespace-nowrap text-[13px] xl:text-[14px] font-[600] text-black hover:text-electronics-primary transition-colors"
            >
              <span>Accessories</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </Link>
            <Link
              href="/category/smart-tv-and-audio"
              className="flex items-center gap-1.5 whitespace-nowrap text-[13px] xl:text-[14px] font-[600] text-black hover:text-electronics-primary transition-colors"
            >
              <span>Smart Tv & Audio</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </Link>
            <Link
              href="/category/smart-wearables"
              className="flex items-center gap-1.5 whitespace-nowrap text-[13px] xl:text-[14px] font-[600] text-black hover:text-electronics-primary transition-colors"
            >
              <span>Smart Wearables</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </Link>
          </nav>

          {/* Special Offer Animated Badge */}
          <Link href="/offers" className="flex-shrink-0 ml-4 hidden lg:block hover:opacity-90 transition-opacity">
            <img
              src="/images/offer-simply.gif"
              alt="Special Offer"
              className="h-7 w-auto object-contain"
            />
          </Link>
        </div>
      </div>

      {/* Pincode Modal */}
      {isPincodeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-electronics-primary" />
                Select Delivery Location
              </h3>
              <button onClick={() => setIsPincodeModalOpen(false)} className="text-gray-400 hover:text-gray-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Enter your Gujarat pincode to enable 30-minute express delivery from your nearest SK Mobile store.
            </p>
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Enter 6-digit Pincode"
                value={tempPincode}
                onChange={(e) => setTempPincode(e.target.value)}
                maxLength={6}
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-electronics-primary"
              />
              <button
                onClick={() => {
                  if (tempPincode.trim().length === 6) {
                    setPincode(tempPincode.trim());
                    setIsPincodeModalOpen(false);
                  }
                }}
                className="bg-electronics-primary hover:bg-electronics-hover text-white px-5 py-2 rounded-lg text-xs font-bold"
              >
                Apply
              </button>
            </div>
            <div className="mt-4 bg-blue-50 rounded-xl p-3 text-xs text-blue-950 border border-blue-100 flex items-start gap-2">
              <Clock className="w-4 h-4 text-electronics-primary flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#16A34A]">30-Minute Delivery Available:</strong> Rajkot, Ahmedabad, Surat, Vadodara, Bhavnagar, and Jamnagar.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-electronics-primary" />
                <h3 className="font-bold text-gray-900">My Cart (0)</h3>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 mb-4 stroke-1" />
              <h4 className="font-bold text-gray-900 text-lg">Your cart is empty</h4>
              <p className="text-xs text-gray-500 mt-1 max-w-xs">
                Explore our latest smartphone deals and add your favorite items to cart.
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 bg-electronics-primary hover:bg-electronics-hover text-white px-6 py-2.5 rounded-lg text-xs font-bold shadow-md"
              >
                Start Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex">
          <div className="bg-white w-4/5 max-w-[320px] h-full flex flex-col shadow-2xl animate-in slide-in-from-left duration-300">
            <div className="p-4 bg-neutral-900 text-white flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Welcome to</p>
                <h3 className="font-extrabold text-base text-white">SK Mobile</h3>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-3 bg-blue-50 border-b border-blue-100 flex items-center justify-between">
              <Link
                href="/signin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-electronics-primary text-white text-xs font-bold px-3 py-1.5 rounded"
              >
                Login / Register
              </Link>
              <Link
                href="/store-locator"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs font-semibold text-gray-700 flex items-center gap-1"
              >
                <Store className="w-3.5 h-3.5 text-electronics-primary" />
                Find Store
              </Link>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-1">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Categories</p>
              {NAVIGATION_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2 px-3 rounded text-xs font-semibold text-gray-800 hover:bg-gray-100"
                >
                  <span>{cat.title}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 -rotate-90" />
                </Link>
              ))}

              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2">Customer Care</p>
              <Link
                href="/contact-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 py-2 px-3 text-xs text-gray-700"
              >
                <Phone className="w-4 h-4 text-electronics-primary" />
                <span>Helpline: +91 99099 12345</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
