import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Sparkles,
  Target,
  Eye,
  CheckCircle2,
  Users,
  Building,
  Heart,
  ArrowRight,
  KeyRound,
  Coins,
  Compass,
} from 'lucide-react';
import { constructSeoMetadata } from '@/lib/seo/metadata';
import { Breadcrumb } from '@/components/public/Breadcrumb';

export const metadata: Metadata = constructSeoMetadata({
  title: 'About REHVO | Reimagining Rental Living in Mumbai',
  description:
    'Learn how REHVO is modernizing real estate renting in Mumbai with transparent pricing, verified title deeds, and zero brokerage.',
  canonicalUrl: 'https://rehvo.in/about',
});

const PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% Title Deed Verification',
    desc: 'Every listed property undergoes Index-II municipal deed audit, electricity meter check, and physical on-site photographic inspection before publishing.',
  },
  {
    icon: KeyRound,
    title: 'Dual-OTP Escrow Protection',
    desc: 'Security deposits are safeguarded under our digital move-in condition baseline. Key handover and deposit refunds require cryptographic OTP mutual consent.',
  },
  {
    icon: Coins,
    title: 'Zero Commission Guaranteed',
    desc: 'Direct connection between verified homeowners, corporate renters, and compatible flatmates with zero middleman brokerage fees.',
  },
  {
    icon: Users,
    title: 'VibeMatch Flatmate Matching',
    desc: 'Deep lifestyle compatibility filters including sleep schedules, dietary habits, work sectors, and cleanliness preferences for shared housing.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto">
          <Breadcrumb items={[{ name: 'About REHVO', url: '/about' }]} />

          <div className="text-center max-w-3xl mx-auto mt-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/10 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>THE REHVO PROPTECH PHILOSOPHY</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Rent without middlemen. <br />
              Live with absolute certainty.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
              REHVO was engineered to replace predatory broker commissions, fake classified photos, and deposit deductions with verified deeds, 3D walkthroughs, and escrow guarantees.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8">
        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#D9E0E8] shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-[#182230]">Our Mission</h2>
            <p className="text-xs sm:text-sm text-[#5B6573] leading-relaxed font-medium">
              To empower every renter, flatmate seeker, and homeowner in India with a 100% commission-free rental marketplace. We believe finding a sanctuary should be based on direct trust, verified facts, and zero friction.
            </p>
          </div>

          <div className="bg-white rounded-[28px] p-7 sm:p-9 border border-[#D9E0E8] shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-[#182230]">Our Vision</h2>
            <p className="text-xs sm:text-sm text-[#5B6573] leading-relaxed font-medium">
              To build the complete residential operating system for India — from natural language AI rental discovery and verified walkthroughs to automated society gate passes and digital rental agreements.
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="space-y-6 mb-14">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-black uppercase text-[#F97316] tracking-wider">
              Engineering Trust
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#182230]">
              The Four Pillars of REHVO
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] p-6 border border-[#D9E0E8] shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-black text-[#182230]">{p.title}</h3>
                    <p className="text-xs text-[#5B6573] leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-[#001741] to-[#0B1F3A] rounded-[28px] p-8 sm:p-10 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-black text-white">Experience Modern Rental Living</h3>
            <p className="text-xs text-slate-300 max-w-lg">
              Explore thousands of verified homes across Mumbai with 0% brokerage and verified landlord deeds.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/explore"
              className="px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-black shadow-md transition"
            >
              Explore Homes
            </Link>
            <Link
              href="/list-property"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold border border-white/20 transition"
            >
              List Property
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
