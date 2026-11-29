'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  Search,
  MessageCircle,
  CalendarCheck,
  Users,
  Home,
  FileCheck,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Phone,
  KeyRound,
} from 'lucide-react';
import { Breadcrumb } from '@/components/public/Breadcrumb';

const HELP_CATEGORIES = [
  {
    id: 'search',
    icon: Search,
    title: 'Finding a Home',
    desc: 'How to search by locality, budget, furnishing type, and metro accessibility with verified marketplace.',
  },
  {
    id: 'chat',
    icon: MessageCircle,
    title: 'Chat with Owner',
    desc: 'Connect directly with verified homeowners and flatmates securely without middleman interference.',
  },
  {
    id: 'visits',
    icon: CalendarCheck,
    title: 'Scheduling Visits',
    desc: 'Book confirmed physical walkthroughs at convenient time slots with instant confirmation.',
  },
  {
    id: 'flatmates',
    icon: Users,
    title: 'Flatmate Matching',
    desc: 'Discover verified flatmate profiles filtered by lifestyle, budget, dietary choices, and work zone.',
  },
  {
    id: 'owners',
    icon: Home,
    title: 'Listing Property',
    desc: 'How landlords and owners can publish residential or commercial spaces with free physical verification.',
  },
  {
    id: 'agreements',
    icon: FileCheck,
    title: 'Rental Agreements',
    desc: 'Instant digital rental agreement draft generation and verified society passes.',
  },
];

const ALL_FAQS = [
  {
    category: 'search',
    q: 'How does REHVO verify listed rental properties in Mumbai?',
    a: 'Every property on REHVO undergoes a 3-step verification: 1) Municipal Index-II title deed validation, 2) Recent electricity bill matching the owner name, and 3) In-person photographic audit by our Mumbai field agents to confirm room conditions and amenities.',
  },
  {
    category: 'search',
    q: 'Are there really Zero Commission and brokerage fees?',
    a: 'Yes, 100%. REHVO does not charge brokerage or commission to renters or homeowners. We connect prospective tenants directly with genuine owners and flatmates.',
  },
  {
    category: 'chat',
    q: 'How does in-app direct chat protect my privacy?',
    a: 'REHVO in-app chat allows you to negotiate, share move-in dates, and ask queries without revealing your personal phone number until you choose to schedule a physical visit or request a call.',
  },
  {
    category: 'visits',
    q: 'Are physical property walkthroughs free to book?',
    a: 'Yes. You can select an available time window directly on any property card or detail page. The homeowner confirms the slot, and meeting instructions are updated instantly in your Visits Hub.',
  },
  {
    category: 'flatmates',
    q: 'How does the VibeMatch compatibility score work?',
    a: 'VibeMatch analyzes 14 lifestyle dimensions including sleeping patterns, cleanliness habits, dietary preferences, pet friendliness, work-from-home frequency, and smoking habits to compute a compatibility percentage.',
  },
  {
    category: 'owners',
    q: 'What is the Move-in Handover OTP protocol?',
    a: 'When an owner hands over the apartment keys on move-in day, the renter provides a 6-digit Handover OTP generated in their REHVO rental workspace. The owner enters this code in the Owner Console to activate the tenancy and lock the security deposit into escrow.',
  },
  {
    category: 'agreements',
    q: 'Does REHVO assist with digital rental agreements and police verification?',
    a: 'Yes. Through our Society Services module, we generate legally compliant, biometric-e-stamped rental agreements under Maharashtra Rent Control Act and handle online Mumbai Police tenant intimation forms directly.',
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    return ALL_FAQS.filter((faq) => {
      const matchesCategory = !selectedCategory || faq.category === selectedCategory;
      const matchesQuery =
        !searchQuery ||
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-20">
      {/* Top Banner */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto">
          <Breadcrumb items={[{ name: 'Help & Support', url: '/help' }]} />

          <div className="text-center max-w-3xl mx-auto mt-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-white/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md border border-white/10">
              <HelpCircle className="w-3.5 h-3.5 text-[#F97316]" />
              <span>REHVO KNOWLEDGE DESK</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              How can we help you?
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
              Find answers on verified listings, scheduling physical visits, flatmate compatibility, and the Dual-OTP damage protection guarantee.
            </p>

            {/* Search Input */}
            <div className="max-w-xl mx-auto pt-2">
              <div className="relative">
                <Search className="w-5 h-5 text-[#5B6573] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search articles, guides, and policies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-[#182230] text-xs sm:text-sm font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F97316]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8 space-y-14">
        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {HELP_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#FFF7ED] border-[#F97316] text-[#001741] shadow-sm'
                    : 'bg-white border-[#D9E0E8] text-[#182230] hover:border-slate-300'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                    isSelected ? 'bg-[#F97316] text-white' : 'bg-[#F5F7FA] text-[#001741]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-black truncate">{cat.title}</h3>
                  <span className="text-[10px] text-[#5B6573] block mt-0.5 line-clamp-1">
                    {cat.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* FAQs Accordion */}
        <div className="bg-white rounded-[28px] p-6 sm:p-10 border border-[#D9E0E8] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#D9E0E8]">
            <h2 className="text-xl font-black text-[#182230]">Frequently Asked Questions</h2>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-bold text-[#F97316] hover:underline"
              >
                Clear Category Filter
              </button>
            )}
          </div>

          <div className="divide-y divide-[#D9E0E8]">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-black text-[#182230]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5B6573] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#F97316]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-[#5B6573] leading-relaxed pr-6 animate-in fade-in duration-150">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Still Need Assistance CTA */}
        <div className="bg-gradient-to-r from-[#001741] to-[#0B1F3A] rounded-[28px] p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-black text-white">Can&apos;t find what you&apos;re looking for?</h3>
            <p className="text-xs text-slate-300">
              Our Mumbai property experts are ready to assist with custom requests and disputes.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-black shadow-md transition"
            >
              Contact Support
            </Link>
            <Link
              href="/chat"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold border border-white/20 transition"
            >
              Open Live Chat
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
