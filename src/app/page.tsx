"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MessageCircle,
  ArrowUp,
  ChevronRight,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Carousel from "@/components/common/Carousel";
import BrandShelf from "@/components/sections/BrandShelf";
import {
  PRODUCTS_CATALOG,
  BRAND_LOGOS,
  NAVIGATION_CATEGORIES,
} from "@/data/reference-data";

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

  // Products filtered for the 6 brand shelves
  const oneplusProducts = PRODUCTS_CATALOG.filter((p) => p.brand === "OnePlus");
  const redmiProducts = PRODUCTS_CATALOG.filter((p) => p.brand === "Redmi" || p.brand === "Xiaomi");
  const motorolaProducts = PRODUCTS_CATALOG.filter((p) => p.brand === "Motorola");
  const tecnoProducts = PRODUCTS_CATALOG.filter((p) => p.brand === "Tecno" || p.brand === "Realme");
  const infinixProducts = PRODUCTS_CATALOG.filter((p) => p.brand === "Infinix" || p.brand === "Samsung");
  const vivoProducts = PRODUCTS_CATALOG.filter((p) => p.brand === "Vivo");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 2-Tier Sticky Header */}
      <Header />

      {/* Main Content Area matching exact container hierarchy */}
      <main className="flex-1 w-full xxl:max-w-[1440px] 2xl:max-w-[1440px] xl:max-w-[1320px] lg:max-w-[1200px] md:max-w-[960px] sm:max-w-[1150px] mx-auto px-2 sm:px-4 lg:px-0">
        {/* ========================================================= */}
        {/* SECTION 01: HERO MEGA BANNER                              */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/category/smart-mobile" className="block relative w-full aspect-[1920/800] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1778657726946.webp"
              alt="Flagship Smartphone Banner"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1616469829941-c7200edec809?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 02: SECONDARY PROMO STRIP                         */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/category/smart-mobile" className="block relative w-full aspect-[1920/400] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1789974946874.webp"
              alt="Special Upgrade Offer"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 03: INTERACTIVE HERO SLIDER CAROUSEL (3 SLIDES)    */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1 overflow-hidden">
          <Carousel autoplay={true} autoplayInterval={4000}>
            <Link href="/category/smart-mobile" className="block relative w-full aspect-[1920/400]">
              <img
                src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1787117875399.webp"
                alt="Big Savings Carnival"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&auto=format&fit=crop&q=80";
                }}
              />
            </Link>
            <Link href="/category/accessories" className="block relative w-full aspect-[1920/400]">
              <img
                src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1785742989223.webp"
                alt="Accessories Super Sale"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&auto=format&fit=crop&q=80";
                }}
              />
            </Link>
            <Link href="/category/smart-tv-and-audio" className="block relative w-full aspect-[1920/400]">
              <img
                src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1785759842127.webp"
                alt="Smart Entertainment Deals"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1600&auto=format&fit=crop&q=80";
                }}
              />
            </Link>
          </Carousel>
        </section>

        {/* ========================================================= */}
        {/* SECTION 04: FINANCIAL PARTNER STRIP (POONAWALLA FINCORP)   */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <a
            href="https://poonawallafincorp.com/"
            target="_blank"
            rel="noreferrer"
            className="block relative w-full aspect-[1920/400] overflow-hidden"
          >
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1791972309542.webp"
              alt="Instant Loan & Easy EMI"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </a>
        </section>

        {/* ========================================================= */}
        {/* SECTION 05: SEASONAL CAMPAIGN BANNER                      */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/category/smart-mobile" className="block relative w-full aspect-[1920/400] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1791972328674.webp"
              alt="Festive Season Offers"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 06: BENTO CATEGORY GRID (SET 1)                   */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch">
            {/* Left tall card */}
            <div className="w-full">
              <Link href="/category/smart-mobile" className="block w-full h-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1785848547436.webp"
                  alt="OPPO Reno16 5G"
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
            {/* Center: Top wide banner + Bottom 2 split banners */}
            <div className="flex flex-col gap-2 sm:gap-4 justify-between">
              <Link href="/category/smart-mobile" className="block w-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1785848547443.webp"
                  alt="OPPO F33 Pro 5G"
                  className="w-full h-auto object-cover"
                />
              </Link>
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                <Link href="/category/smart-mobile" className="block rounded overflow-hidden">
                  <img
                    src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1785848547460.webp"
                    alt="OPPO F33 5G"
                    className="w-full h-auto object-cover"
                  />
                </Link>
                <Link href="/category/smart-mobile" className="block rounded overflow-hidden">
                  <img
                    src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-3-1785848547490.webp"
                    alt="OPPO Find X9 Series"
                    className="w-full h-auto object-cover"
                  />
                </Link>
              </div>
            </div>
            {/* Right tall card */}
            <div className="w-full">
              <Link href="/category/smart-mobile" className="block w-full h-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-4-1785849117933.webp"
                  alt="OPPO Reno16c 5G"
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 07: PROMOTIONAL MID-STRIP 1                       */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/category/smart-mobile" className="block relative w-full aspect-[1920/400] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1789975117916.webp"
              alt="Promotional Strip 1"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 08: TWO-COLUMN SPLIT PROMO BANNER (2/3 + 1/3)     */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1 grid grid-cols-1 md:grid-cols-3 gap-2">
          <Link href="/category/smart-mobile" className="md:col-span-2 block rounded overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1785913149753.webp"
              alt="Split 1"
              className="w-full h-full object-cover"
            />
          </Link>
          <Link href="/category/accessories" className="md:col-span-1 block rounded overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1785913149760.webp"
              alt="Split 2"
              className="w-full h-full object-cover"
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 09: BENTO CATEGORY GRID (SET 2)                   */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch">
            {/* Left tall card */}
            <div className="w-full">
              <Link href="/category/accessories" className="block w-full h-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1784632461214.webp"
                  alt="Featured category 1"
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
            {/* Center: Top wide banner + Bottom 2 split banners */}
            <div className="flex flex-col gap-2 sm:gap-4 justify-between">
              <Link href="/category/accessories" className="block w-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1784637186150.webp"
                  alt="Featured category 2"
                  className="w-full h-auto object-cover"
                />
              </Link>
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                <Link href="/category/accessories" className="block rounded overflow-hidden">
                  <img
                    src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1784637186165.webp"
                    alt="Featured category 3"
                    className="w-full h-auto object-cover"
                  />
                </Link>
                <Link href="/category/accessories" className="block rounded overflow-hidden">
                  <img
                    src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-3-1784637186187.webp"
                    alt="Featured category 4"
                    className="w-full h-auto object-cover"
                  />
                </Link>
              </div>
            </div>
            {/* Right tall card */}
            <div className="w-full">
              <Link href="/category/accessories" className="block w-full h-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-4-1784632461310.webp"
                  alt="Featured category 5"
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 10: FOUR-COLUMN DEAL SHOWCASE                     */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1 grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1785915974912.webp",
            "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1785915974922.webp",
            "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1785915974935.webp",
            "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-3-1785915974958.webp",
          ].map((url, i) => (
            <Link key={i} href="/category/smart-mobile" className="block aspect-square overflow-hidden">
              <img
                src={url}
                alt="Deal Card"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=80";
                }}
              />
            </Link>
          ))}
        </section>

        {/* ========================================================= */}
        {/* SECTION 11: MULTI-ITEM DEALS SLIDER                       */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 sm:grid sm:grid-cols-3 lg:grid-cols-6">
            {[
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786535031519.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1786535031529.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1786535031544.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-3-1786535031569.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-4-1786535031603.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-5-1786535031630.webp",
            ].map((dealImg, idx) => (
              <Link
                key={idx}
                href="/category/smart-mobile"
                className="w-[145px] sm:w-auto flex-shrink-0 block aspect-square overflow-hidden bg-gray-50 rounded"
              >
                <img
                  src={dealImg}
                  alt="Deal Banner"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=80";
                  }}
                />
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 12: PROMOTIONAL MID-STRIP 2                       */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/category/accessories" className="block relative w-full aspect-[1920/400] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1789975153409.webp"
              alt="Device Protection"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 13: "SHOP BY PRICE" 3-TIER SEGMENT                */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1 py-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {[
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1779766671351.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1779766671359.webp",
              "https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1779766671367.webp",
            ].map((pImg, idx) => (
              <Link key={idx} href="/category/smart-mobile" className="block rounded overflow-hidden shadow-sm">
                <img src={pImg} alt="Shop by Price" className="w-full h-auto object-cover" />
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 14: STORE LOCATOR PROMOTION BANNER                */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/store-locator" className="block relative w-full aspect-[1920/400] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1782980769391.webp"
              alt="Visit Your Nearest Store"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 15: BENTO PREMIUM TECH GRID                       */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch">
            {/* Left tall card */}
            <div className="w-full">
              <Link href="/category/smart-wearables" className="block w-full h-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1779878796484.webp"
                  alt="Premium Tech 1"
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
            {/* Center: Top wide banner + Bottom 2 split banners */}
            <div className="flex flex-col gap-2 sm:gap-4 justify-between">
              <Link href="/category/smart-wearables" className="block w-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1779878796491.webp"
                  alt="Premium Tech 2"
                  className="w-full h-auto object-cover"
                />
              </Link>
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                <Link href="/category/smart-wearables" className="block rounded overflow-hidden">
                  <img
                    src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1779878796494.webp"
                    alt="Premium Tech 3"
                    className="w-full h-auto object-cover"
                  />
                </Link>
                <Link href="/category/smart-wearables" className="block rounded overflow-hidden">
                  <img
                    src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-3-1779878796500.webp"
                    alt="Premium Tech 4"
                    className="w-full h-auto object-cover"
                  />
                </Link>
              </div>
            </div>
            {/* Right tall card */}
            <div className="w-full">
              <Link href="/category/smart-wearables" className="block w-full h-full rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-4-1779878796524.webp"
                  alt="Premium Tech 5"
                  className="w-full h-full object-cover"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 16: PROMOTIONAL MID-STRIP 3                       */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <Link href="/category/smart-mobile" className="block relative w-full aspect-[1920/400] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786686962985.webp"
              alt="Exchange Bonus"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1600&auto=format&fit=crop&q=80";
              }}
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* SECTION 17: "YOUR ONE-STOP SHOP" MULTI-CARD               */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 items-stretch">
            {/* Left big card */}
            <Link href="/category/accessories" className="block rounded overflow-hidden h-full">
              <img
                src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1785999386720.webp"
                alt="Gadget Showcase"
                className="w-full h-full object-cover"
              />
            </Link>
            {/* Right 2x2 grid of 4 squares */}
            <div className="grid grid-cols-2 gap-2">
              <Link href="/category/accessories" className="block rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1785999386725.webp"
                  alt="Item 1"
                  className="w-full h-auto object-cover"
                />
              </Link>
              <Link href="/category/accessories" className="block rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-2-1785999386745.webp"
                  alt="Item 2"
                  className="w-full h-auto object-cover"
                />
              </Link>
              <Link href="/category/accessories" className="block rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-3-1785999386762.webp"
                  alt="Item 3"
                  className="w-full h-auto object-cover"
                />
              </Link>
              <Link href="/category/accessories" className="block rounded overflow-hidden">
                <img
                  src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-4-1785999386782.webp"
                  alt="Item 4"
                  className="w-full h-auto object-cover"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 18: TWO-COLUMN SPLIT PROMO BANNER 2               */}
        {/* ========================================================= */}
        <section className="w-full lg:mb-[1px] mb-1 grid grid-cols-1 md:grid-cols-2 gap-2">
          <Link href="/category/smart-mobile" className="block aspect-[21/9] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786540015995.webp"
              alt="Split Promotion 3"
              className="w-full h-full object-cover"
            />
          </Link>
          <Link href="/category/smart-wearables" className="block aspect-[21/9] overflow-hidden">
            <img
              src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-1-1786531064644.webp"
              alt="Split Promotion 4"
              className="w-full h-full object-cover"
            />
          </Link>
        </section>

        {/* ========================================================= */}
        {/* BRAND SHELVES: SECTIONS 19 TO 24                          */}
        {/* ========================================================= */}

        {/* SECTION 19: ONEPLUS BRAND SHELF */}
        <BrandShelf
          brandName="OnePlus"
          brandSlug="oneplus"
          bannerImage="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786002069162.webp"
          products={oneplusProducts}
        />

        {/* SECTION 20: REDMI / XIAOMI BRAND SHELF */}
        <BrandShelf
          brandName="Redmi"
          brandSlug="mi"
          bannerImage="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786002081515.webp"
          products={redmiProducts}
        />

        {/* SECTION 21: MOTOROLA BRAND SHELF */}
        <BrandShelf
          brandName="Motorola"
          brandSlug="motorola"
          bannerImage="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786020473203.webp"
          products={motorolaProducts}
        />

        {/* SECTION 22: TECNO BRAND SHELF */}
        <BrandShelf
          brandName="Tecno"
          brandSlug="tecno"
          bannerImage="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786020698322.webp"
          products={tecnoProducts}
        />

        {/* SECTION 23: INFINIX BRAND SHELF */}
        <BrandShelf
          brandName="Infinix"
          brandSlug="infinix"
          bannerImage="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786021089220.webp"
          products={infinixProducts}
        />

        {/* SECTION 24: VIVO BRAND SHELF */}
        <BrandShelf
          brandName="Vivo"
          brandSlug="vivo"
          bannerImage="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/feeds/web/-0-1786021472443.webp"
          products={vivoProducts}
        />

        {/* ========================================================= */}
        {/* SECTION 25: "SHOP BY CATEGORIES" CIRCULAR ICON GRID       */}
        {/* ========================================================= */}
        <section className="w-full my-6 py-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight">Shop By Categories</h2>
            <Link href="/category/smart-mobile" className="text-xs font-bold text-electronics-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="flex items-center justify-around gap-2 overflow-x-auto no-scrollbar py-2">
            {[
              { name: "Smart Mobile", slug: "smart-mobile", icon: "📱" },
              { name: "Tablets & Laptops", slug: "ipad-tablets-and-laptops", icon: "💻" },
              { name: "Accessories", slug: "accessories", icon: "🎧" },
              { name: "Smart Wearables", slug: "smart-wearables", icon: "⌚" },
              { name: "Computer Accessories", slug: "computer-accessories", icon: "🖥️" },
            ].map((cat, idx) => (
              <Link
                key={idx}
                href={`/category/${cat.slug}`}
                className="flex flex-col items-center group text-center min-w-[75px]"
              >
                <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-200 group-hover:border-electronics-primary group-hover:shadow-md flex items-center justify-center text-xl transition-all duration-300 group-hover:scale-110 mb-1.5">
                  {cat.icon}
                </div>
                <span className="text-[11px] font-semibold text-gray-800 group-hover:text-electronics-primary transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 26: "SHOP BY BRANDS" 19-PARTNER LOGO MARQUEE      */}
        {/* ========================================================= */}
        <section className="w-full my-6 border-y border-gray-100 py-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight">Shop By Brands</h2>
            <span className="text-xs text-gray-400 font-semibold">100% Authorized Partner</span>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2">
            {BRAND_LOGOS.map((brand, idx) => (
              <Link
                key={idx}
                href={`/brand/${brand.slug}`}
                className="flex-shrink-0 w-24 h-10 bg-white rounded border border-gray-200 hover:border-electronics-primary flex items-center justify-center p-1.5 transition-all group"
              >
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="max-h-6 max-w-full object-contain grayscale group-hover:grayscale-0 transition-all"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </Link>
            ))}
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
