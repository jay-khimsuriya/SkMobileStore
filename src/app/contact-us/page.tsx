"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ContactUsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 max-w-[1320px] w-full mx-auto px-4 py-8">
        <div className="mb-8">
          <span className="text-xs font-bold text-electronics-primary uppercase tracking-wider">
            Customer Support & Inquiries
          </span>
          <h1 className="text-3xl font-black text-gray-900 mt-1">Contact Us</h1>
          <p className="text-xs text-gray-500 mt-1">
            Have questions about an order, 30-minute delivery, or repair service? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Contact Details Cards */}
          <div className="space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Corporate Headquarters
              </span>
              <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-electronics-primary" />
                SK Mobile — Ambawadi, Ahmedabad
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Mini Municipal Market, Bhudarpura Road, Opp. Chandan Medical Store, Ambawadi, Ahmedabad, Gujarat 380006, India.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                Customer Care Helplines
              </span>
              <div className="text-xs text-gray-700 space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-electronics-primary" />
                  <span>Call: +91 76982 84230 (8 AM to 10 PM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-electronics-primary" />
                  <span>Email: support@skmobile.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-green-600" />
                  <a
                    href="https://wa.link/5qjjit"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-green-600 hover:underline"
                  >
                    WhatsApp Chat Support
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-extrabold text-lg text-gray-900 mb-1">Send Us a Message</h3>
            <p className="text-xs text-gray-500 mb-6">Our support team responds within 2-4 business hours.</p>

            {submitted ? (
              <div className="p-8 text-center bg-green-50 rounded-xl border border-green-200">
                <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-2" />
                <h4 className="font-bold text-green-900 text-base">Inquiry Submitted Successfully</h4>
                <p className="text-xs text-green-700 mt-1">
                  Thank you! Our customer support representative will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Patel"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-electronics-primary"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit Mobile Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-electronics-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-electronics-primary"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Subject</label>
                  <input
                    type="text"
                    placeholder="Order query, delivery status, exchange offer..."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-electronics-primary"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-electronics-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-electronics-primary hover:bg-electronics-hover text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
