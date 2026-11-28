"use client";

import React from "react";
import Link from "next/link";
import { Package, Truck, ChevronRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function OrdersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8">
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-electronics-primary">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-gray-900">My Orders</span>
        </nav>

        <h1 className="text-2xl font-black text-gray-900 mb-2">My Orders & Tracking</h1>
        <p className="text-xs text-gray-500 mb-8">Track your 30-minute local deliveries and previous retail orders.</p>

        {/* Demo Orders List */}
        <div className="space-y-4 max-w-3xl">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100 text-xs">
              <div>
                <span className="text-gray-400">Order ID:</span>{" "}
                <strong className="text-gray-900">#PT-2026-9812</strong>
              </div>
              <div>
                <span className="text-gray-400">Placed on:</span>{" "}
                <span className="text-gray-700">Nov 28, 2026</span>
              </div>
              <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                Delivered in 28 mins
              </span>
            </div>

            <div className="flex items-center gap-4">
              <img
                src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/pims/cp_img/6921815630517_1.webp"
                alt="Product"
                className="w-16 h-16 object-contain rounded-lg bg-gray-50 p-1 border border-gray-100"
              />
              <div className="flex-1">
                <h4 className="text-xs font-bold text-gray-900">
                  ONEPLUS 15 5G 12/256GB MOBILE PHONE INFINITE BLACK
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">Fulfilled by: Poojara Heights Flagship, Rajkot</p>
                <div className="text-sm font-black text-gray-900 mt-1">₹85,999.00</div>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button className="px-4 py-1.5 border border-gray-300 rounded-lg text-xs font-bold text-gray-700 hover:bg-gray-50">
                Download Invoice
              </button>
              <button className="px-4 py-1.5 bg-electronics-primary hover:bg-electronics-hover text-white rounded-lg text-xs font-bold">
                Buy Again
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
