import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, Truck, Headphones } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-gray-300 mt-16 border-t-4 border-electronics-primary print:hidden">
      {/* Trust Badges Bar */}
      <div className="bg-neutral-950 border-b border-neutral-800 py-6">
        <div className="max-w-[1320px] mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-electronics-primary flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">30-Min Delivery</h5>
              <p className="text-xs text-gray-400">From nearest store in Gujarat</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-electronics-primary flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">100% Genuine</h5>
              <p className="text-xs text-gray-400">Brand warranty guaranteed</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-electronics-primary flex-shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Expert Support</h5>
              <p className="text-xs text-gray-400">Dedicated phone & WhatsApp</p>
            </div>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-electronics-primary flex-shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Easy Exchange</h5>
              <p className="text-xs text-gray-400">Best buyback price for old phone</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer Content */}
      <div className="max-w-[1320px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info & Corporate Office */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <img
                src="https://izoleapv4-prod-assets.izoleap.com/izoleap_m_31/masters/crm/Poojara-logo-1753099967449.webp"
                alt="Poojara Telecom"
                className="h-10 w-auto object-contain brightness-0 invert"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = "none";
                }}
              />
              <span className="font-extrabold text-2xl tracking-tight text-white">
                POOJARA<span className="text-electronics-primary">.</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Poojara Telecom is Gujarat's premier mobile & electronics retail chain with over 250+ authorized stores. Providing genuine smartphones, tablets, wearables, accessories, and instant 30-minute delivery.
            </p>
            <div className="space-y-2 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-electronics-primary flex-shrink-0 mt-0.5" />
                <span>Poojara Heights, 150 Feet Ring Road, Near Indira Circle, Rajkot, Gujarat 360005</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-electronics-primary flex-shrink-0" />
                <span>Customer Care: +91 99099 12345 (10 AM - 9 PM)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-electronics-primary flex-shrink-0" />
                <span>support@poojaratele.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Policies */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Policies</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/cms/privacy-policy" className="hover:text-electronics-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cms/return-policy" className="hover:text-electronics-primary transition-colors">
                  Return & Cancellation
                </Link>
              </li>
              <li>
                <Link href="/cms/terms-and-conditions" className="hover:text-electronics-primary transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cms/refund-policy" className="hover:text-electronics-primary transition-colors">
                  Shipping & Delivery Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Know Us */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Know Us</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/cms/about-us" className="hover:text-electronics-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/store-locator" className="hover:text-electronics-primary transition-colors">
                  Store Locator (250+ Stores)
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-electronics-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/cms/connect-with-us" className="hover:text-electronics-primary transition-colors">
                  Connect With Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Customer Account & Connect */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">Customer Care</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link href="/my-account/orders" className="hover:text-electronics-primary transition-colors">
                  Track My Orders
                </Link>
              </li>
              <li>
                <Link href="/my-account/wishlist" className="hover:text-electronics-primary transition-colors">
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link href="/signin" className="hover:text-electronics-primary transition-colors">
                  Sign In / Register
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.link/5qjjit"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-green-400 hover:text-green-300 font-bold mt-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Partners & Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Poojara Telecom Pvt. Ltd. All Rights Reserved. Reference Replica Prototype.</p>
          <div className="flex items-center gap-3 text-gray-400">
            <span className="font-semibold text-gray-300">100% Secure Payments:</span>
            <span className="px-2 py-0.5 rounded bg-neutral-800 text-[10px] font-bold">UPI</span>
            <span className="px-2 py-0.5 rounded bg-neutral-800 text-[10px] font-bold">VISA</span>
            <span className="px-2 py-0.5 rounded bg-neutral-800 text-[10px] font-bold">MasterCard</span>
            <span className="px-2 py-0.5 rounded bg-neutral-800 text-[10px] font-bold">RuPay</span>
            <span className="px-2 py-0.5 rounded bg-neutral-800 text-[10px] font-bold">Bajaj Finserv EMI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
