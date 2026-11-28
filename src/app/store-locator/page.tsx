"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, Search, Navigation, Store } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { STORE_LOCATIONS } from "@/data/reference-data";

export default function StoreLocatorPage() {
  const [selectedCity, setSelectedCity] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const cities = ["All", "Rajkot", "Ahmedabad", "Surat", "Vadodara", "Bhavnagar"];

  const filteredStores = STORE_LOCATIONS.filter((s) => {
    if (selectedCity !== "All" && s.city !== selectedCity) return false;
    if (
      searchQuery.trim() &&
      !s.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !s.address.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !s.city.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <span className="text-xs font-bold text-electronics-primary uppercase tracking-wider">
            Gujarat's Largest Retail Network
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">
            Discover Our Store Locator List in Cities
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Find your nearest Poojara Telecom store for hands-on phone trials, instant 30-min delivery, and repair support.
          </p>
        </div>

        {/* Search & City Filter Bar */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex-1 w-full relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search stores by area or landmark..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-electronics-primary"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto no-scrollbar">
            <span className="text-xs text-gray-500 font-bold whitespace-nowrap">City:</span>
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCity === city
                    ? "bg-electronics-primary text-white shadow-sm"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Split View: Store List + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Store Cards List */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-700">
              Showing {filteredStores.length} Verified Stores
            </h3>
            {filteredStores.map((store) => (
              <div
                key={store.id}
                className="bg-white border border-gray-200 hover:border-electronics-primary rounded-xl p-5 shadow-sm hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-electronics-primary px-2 py-0.5 rounded">
                      {store.city}
                    </span>
                    <h4 className="font-extrabold text-base text-gray-900 mt-1">{store.name}</h4>
                  </div>
                  {store.isExpressDelivery && (
                    <span className="text-[10px] font-bold text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded">
                      30-Min Delivery Hub
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-600 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-electronics-primary flex-shrink-0 mt-0.5" />
                  <span>{store.address}</span>
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gray-400" />
                    {store.phone}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    {store.timing}
                  </span>
                </div>

                <div className="pt-2 flex gap-2">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(store.name + " " + store.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2 bg-neutral-900 hover:bg-black text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Get Directions
                  </a>
                  <a
                    href={`tel:${store.phone}`}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-xs font-bold"
                  >
                    Call Store
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Map Embed */}
          <div className="sticky top-24 rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-[4/3] bg-gray-100">
            <iframe
              title="Poojara Telecom Store Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118147.68202047385!2d70.73889445214844!3d22.273630800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c98ac71cdf0f%3A0x868b4498305f6e85!2sPoojara%20Telecom!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
