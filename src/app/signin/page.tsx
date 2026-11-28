"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function SignInPage() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="bg-white border border-gray-200 rounded-3xl p-8 max-w-md w-full shadow-xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-orange-100 text-electronics-primary rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Phone className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black text-gray-900">Login or Sign Up</h1>
            <p className="text-xs text-gray-500 mt-1">
              Enter your mobile number to access orders, saved addresses, and express checkout.
            </p>
          </div>

          {isLoggedIn ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-14 h-14 text-green-600 mx-auto mb-3" />
              <h3 className="font-extrabold text-lg text-gray-900">Welcome Back!</h3>
              <p className="text-xs text-gray-500 mt-1 mb-6">You are now logged in as +91 {mobileNumber}</p>
              <Link
                href="/"
                className="block w-full py-3 bg-electronics-primary hover:bg-electronics-hover text-white rounded-xl text-xs font-bold text-center"
              >
                Return to Homepage
              </Link>
            </div>
          ) : !otpSent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (mobileNumber.length === 10) setOtpSent(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Mobile Number</label>
                <div className="flex rounded-xl border border-gray-300 overflow-hidden focus-within:border-electronics-primary">
                  <span className="bg-gray-100 px-3 py-2.5 text-xs font-bold text-gray-600 border-r border-gray-300 flex items-center">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ""))}
                    className="flex-1 px-3 py-2.5 text-xs text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={mobileNumber.length !== 10}
                className="w-full py-3 bg-electronics-primary hover:bg-electronics-hover disabled:bg-gray-300 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <span>Get OTP</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-[11px] text-gray-400 pt-2 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
                <span>By continuing, you agree to Poojara Telecom Terms & Privacy</span>
              </div>
            </form>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (otp.length === 4) setIsLoggedIn(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Enter 4-Digit OTP sent to +91 {mobileNumber}
                </label>
                <input
                  type="text"
                  required
                  maxLength={4}
                  placeholder="Demo OTP: 1234"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full text-center tracking-widest text-lg font-black bg-gray-50 border border-gray-300 rounded-xl p-2.5 focus:outline-none focus:border-electronics-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-neutral-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-colors"
              >
                Verify & Login
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
