import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Smartphone,
  QrCode,
  Star,
  ShieldCheck,
  Zap,
  Bell,
  Wallet,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Apple,
  MessageSquare,
  Lock,
  Home,
  Search,
  Users,
  User,
  KeyRound,
  Coins,
} from 'lucide-react';
import { constructSeoMetadata } from '@/lib/seo/metadata';
import { generateBreadcrumbSchema } from '@/lib/seo/schema';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

export const metadata: Metadata = constructSeoMetadata({
  title: 'Download REHVO App | iOS & Android | Mumbai Verified Marketplace',
  description:
    'Experience the complete REHVO platform on iOS and Android. Unlock instant mobile notifications, direct homeowner chat, scheduled visit tracking, and R-Cash rewards.',
  canonicalUrl: 'https://rehvo.in/download',
});

const APP_FEATURES = [
  {
    icon: Bell,
    title: 'Instant Push & Price Alerts',
    desc: 'Instant notifications when verified homes in your shortlisted society or street go live or reduce rent.',
  },
  {
    icon: MessageSquare,
    title: 'Mobile Real-Time Chat',
    desc: 'Direct communication with homeowners and prospective flatmates on the go with zero middleman interference.',
  },
  {
    icon: KeyRound,
    title: 'Dual-OTP Move-in Keys',
    desc: 'Handover security codes and deposit escrow release tokens stored securely in your pocket on inspection day.',
  },
  {
    icon: Coins,
    title: 'R-Cash Coins & Scratch Cards',
    desc: 'Earn 1% cash rewards on every rent payment, redeemable for rent discounts and verified home services.',
  },
];

const COMPARISON_ITEMS = [
  { feature: 'Search Verified Properties & 3D Walkthroughs', web: true, app: true },
  { feature: 'Explore AI Rental Insights & Locality Reports', web: true, app: true },
  { feature: 'Direct Real-Time Chat with Homeowners', web: true, app: true },
  { feature: 'Rental Tenancy Workspace & Handover OTP', web: true, app: true },
  { feature: 'Maintenance Ticket SLAs & Rent Receipts', web: true, app: true },
  { feature: 'Push Notifications & WhatsApp Visit Reminders', web: false, app: true },
  { feature: 'Biometric FaceID Login & Offline Key QR', web: false, app: true },
];

export default function DownloadPage() {
  const breadcrumbs = [{ name: 'Download App', url: '/download' }];
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Download App', url: '/download' },
  ]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1280px] mx-auto mb-6">
          <Breadcrumbs items={breadcrumbs} className="text-slate-300" />
        </div>

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Store CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
              The Native Mobile Companion
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
              Rent Smart. <br />
              <span className="text-[#F97316]">Zero Commission Guaranteed.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Download the REHVO mobile app for iOS and Android. Direct owner contact, AI neighborhood concierge, automated society gate passes, and rental rewards in your pocket.
            </p>

            {/* Ratings Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-sm text-white ml-1">4.9</span>
                <span className="text-xs text-slate-300">(8.4k reviews)</span>
              </div>
              <div className="h-4 w-px bg-white/20 hidden sm:block" />
              <div className="text-xs text-slate-200 font-medium">
                <span className="font-bold text-white">50,000+</span> Renters in Mumbai
              </div>
            </div>

            {/* Store Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-[#001741] hover:bg-slate-100 font-bold px-7 py-3.5 rounded-2xl text-xs transition shadow-lg"
              >
                <Apple className="w-5 h-5 text-black" />
                <div className="text-left">
                  <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider leading-none">Download on the</div>
                  <div className="text-sm font-black leading-tight">App Store</div>
                </div>
              </a>

              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-[#001741] hover:bg-slate-100 font-bold px-7 py-3.5 rounded-2xl text-xs transition shadow-lg"
              >
                <div className="text-left">
                  <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider leading-none">Get it on</div>
                  <div className="text-sm font-black leading-tight">Google Play</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: QR Code Container */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-white rounded-[32px] p-8 border border-[#D9E0E8] shadow-2xl text-center max-w-sm w-full space-y-4">
              <span className="text-[11px] font-black uppercase text-[#F97316] tracking-wider block">
                Instant Scan
              </span>
              <div className="w-44 h-44 mx-auto p-3 bg-[#F5F7FA] rounded-2xl border border-[#D9E0E8] flex items-center justify-center">
                <QrCode className="w-full h-full text-[#001741]" />
              </div>
              <p className="text-xs text-[#5B6573] leading-relaxed">
                Point your phone camera to download the official REHVO app directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Features Grid */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8 space-y-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APP_FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-[24px] p-6 border border-[#D9E0E8] shadow-sm space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-[#182230]">{feat.title}</h3>
                <p className="text-xs text-[#5B6573] leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Web App vs Mobile App Comparison */}
        <div className="bg-white rounded-[28px] p-6 sm:p-10 border border-[#D9E0E8] shadow-sm space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-black text-[#182230]">Unified Across Devices</h2>
            <p className="text-xs text-[#5B6573]">
              Enjoy full SaaS workspace parity on your desktop and instant push convenience on your mobile phone.
            </p>
          </div>

          <div className="divide-y divide-[#D9E0E8] max-w-3xl mx-auto">
            {COMPARISON_ITEMS.map((item, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between text-xs">
                <span className="font-bold text-[#182230]">{item.feature}</span>
                <div className="flex items-center gap-8 shrink-0">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="hidden sm:inline">Web App</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-[#F97316] font-bold">
                    <CheckCircle2 className="w-4 h-4 text-[#F97316]" />
                    <span className="hidden sm:inline">Mobile App</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
