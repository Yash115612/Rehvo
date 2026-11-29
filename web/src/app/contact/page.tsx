'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  HelpCircle,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Building,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Breadcrumb } from '@/components/public/Breadcrumb';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'renter_support',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-20">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto">
          <Breadcrumb items={[{ name: 'Contact REHVO', url: '/contact' }]} />

          <div className="text-center max-w-3xl mx-auto mt-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-white/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
              <span>DIRECT SUPPORT &amp; INQUIRIES</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              We&apos;re Here to Help You
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
              Have a question about a rental listing, visit scheduling, or owner verification? Our Mumbai team is available 7 days a week.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact Channels (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#D9E0E8] shadow-sm space-y-6">
              <h2 className="text-xl font-black text-[#182230]">Contact Channels</h2>

              <div className="space-y-4">
                <a
                  href="tel:+919820123456"
                  className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex items-center gap-3.5 hover:border-[#F97316] transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#5B6573] block">Phone Support</span>
                    <span className="text-xs font-black text-[#182230] group-hover:text-[#F97316] transition">
                      +91 98201 23456
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:support@rehvo.in"
                  className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex items-center gap-3.5 hover:border-[#F97316] transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#5B6573] block">Email Concierge</span>
                    <span className="text-xs font-black text-[#182230] group-hover:text-[#F97316] transition">
                      support@rehvo.in
                    </span>
                  </div>
                </a>

                <Link
                  href="/chat"
                  className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex items-center gap-3.5 hover:border-[#F97316] transition group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#5B6573] block">In-App Chat</span>
                    <span className="text-xs font-black text-[#182230] group-hover:text-emerald-700 transition">
                      Instant Concierge Desk
                    </span>
                  </div>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#D9E0E8] space-y-2 text-xs text-[#5B6573]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                  <span>REHVO Technologies Pvt. Ltd., Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#5B6573] shrink-0" />
                  <span>Mon – Sun: 9:00 AM – 8:00 PM IST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[28px] p-6 sm:p-10 border border-[#D9E0E8] shadow-sm">
              <h2 className="text-xl font-black text-[#182230] mb-1">Send a Direct Message</h2>
              <p className="text-xs text-[#5B6573] mb-6">
                Our support team typically responds within 30 minutes during business hours.
              </p>

              {isSubmitted ? (
                <div className="p-8 text-center space-y-4 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-[#182230]">Message Received!</h3>
                  <p className="text-xs text-[#5B6573] max-w-sm mx-auto">
                    Thank you, {formData.name}. Our concierge team has been notified and will reach out to you via {formData.email || 'email'} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#001741] text-white text-xs font-bold transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#182230] block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Siddharth Roy"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#182230] block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="siddharth@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#182230] block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-[#182230] block mb-1">Inquiry Topic</label>
                      <select
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316] bg-white"
                      >
                        <option value="renter_support">Renting a Verified Home</option>
                        <option value="owner_listing">Listing as a Homeowner</option>
                        <option value="flatmates">Flatmate &amp; Roommate Help</option>
                        <option value="damage_protection">Damage Protection &amp; Escrow</option>
                        <option value="technical">App Support &amp; Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#182230] block mb-1">Your Message</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="How can we assist your rental journey? Please mention the property or locality if applicable."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-xs transition shadow-md shadow-orange-950/20 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
