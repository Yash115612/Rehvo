import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Eye,
  Users,
  PhoneCall,
  ArrowRight,
  KeyRound,
  Coins,
  Camera,
  FileCheck,
  Scale,
} from 'lucide-react';
import { constructSeoMetadata } from '@/lib/seo/metadata';
import { Breadcrumb } from '@/components/public/Breadcrumb';

export const metadata: Metadata = constructSeoMetadata({
  title: 'Safety, Trust & Damage Protection Guarantee | REHVO Mumbai',
  description:
    'Learn how REHVO protects renters and homeowners with 100% verified Index-II deeds, Dual-OTP Handover protocols, and deposit escrow protection.',
  canonicalUrl: 'https://rehvo.in/safety',
});

const DAMAGE_PROTECTION_STEPS = [
  {
    step: '01',
    title: 'Room-by-Room Move-in Inspection',
    desc: 'Before key exchange, both parties complete a digital room-by-room condition checklist (walls, flooring, appliances, plumbing, fixtures).',
  },
  {
    step: '02',
    title: 'High-Res Evidence Upload',
    desc: 'Timestamped high-resolution photos and video walkthroughs are permanently stored on immutable tamper-evident storage as the baseline state.',
  },
  {
    step: '03',
    title: 'Mutual Handover OTP Release',
    desc: 'Tenant receives a 6-digit Handover OTP. The owner enters this OTP on move-in day to confirm key possession and lock deposit into escrow.',
  },
  {
    step: '04',
    title: 'Active Tenancy & SLA Maintenance',
    desc: 'All repair tickets and routine wear-and-tear requests are logged directly in the web app with guaranteed 2-hour technician response.',
  },
  {
    step: '05',
    title: 'Move-Out Before/After Comparison',
    desc: 'At lease end, move-out condition is compared against original baseline photos. Normal wear-and-tear cannot be deducted as damage.',
  },
  {
    step: '06',
    title: 'Closure OTP & Escrow Refund',
    desc: 'Owner receives the Closure OTP; tenant inputs it to trigger instant, automated security deposit release from REHVO Escrow.',
  },
];

const SCAM_PREVENTION = [
  {
    icon: ShieldCheck,
    title: 'Never Pay Before Physical or Live Inspection',
    desc: 'Never transfer token money, advance rent, or key deposits to anyone before physically visiting the property or completing authenticated verification on REHVO.',
  },
  {
    icon: Lock,
    title: 'Verify Direct Ownership via Index-II',
    desc: 'REHVO audits municipal title deeds and electricity meters. If someone claiming to represent an owner asks for side payments or brokerage, report them.',
  },
  {
    icon: Users,
    title: 'Verified Flatmate Profiles Only',
    desc: 'Connect with working professionals and students whose phone numbers, government IDs, and company emails have been verified.',
  },
  {
    icon: AlertTriangle,
    title: 'Beware of "Gate Pass" Fee Scams',
    desc: 'Legitimate owners on REHVO will never charge for gate passes or QR codes to view a society. Walkthrough visits booked through REHVO are 100% free.',
  },
];

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto">
          <Breadcrumb items={[{ name: 'Trust & Safety', url: '/safety' }]} />

          <div className="text-center max-w-3xl mx-auto mt-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-white/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-md border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% RENTER &amp; OWNER GUARANTEE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Trust, Safety &amp; Damage Protection
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
              How REHVO eliminates rental disputes, safeguards security deposits in escrow, and ensures verified direct transactions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8 space-y-14">
        {/* Damage Protection Tenancy Workflow */}
        <div className="bg-white rounded-[28px] p-6 sm:p-10 border border-[#D9E0E8] shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-black uppercase text-[#F97316] tracking-wider">
              Dual-OTP Escrow Protocol
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#182230]">
              The REHVO Damage Protection Workflow
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6573]">
              A cryptographic mutual-consent mechanism designed to protect both renters and property owners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DAMAGE_PROTECTION_STEPS.map((s, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black font-mono text-[#F97316]">{s.step}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="text-sm font-black text-[#182230]">{s.title}</h3>
                  <p className="text-xs text-[#5B6573] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* OTP Protocol Roles Banner */}
          <div className="p-5 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-black text-[#001741]">
                <KeyRound className="w-4 h-4 text-[#F97316]" />
                <span>Move-in Handover OTP</span>
              </div>
              <p className="text-xs text-[#5B6573]">
                <strong>Renter receives OTP &bull; Owner enters in console.</strong> Ensures physical keys are inspected and received before tenancy officially activates.
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-black text-[#001741]">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Move-out Closure OTP</span>
              </div>
              <p className="text-xs text-[#5B6573]">
                <strong>Owner receives OTP &bull; Renter enters in console.</strong> Unlocks the deposit from REHVO Escrow once room inspection is agreed upon.
              </p>
            </div>
          </div>
        </div>

        {/* Scam Prevention & Verification Rules */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-black uppercase text-[#F97316] tracking-wider">
              Security Best Practices
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#182230]">
              Scam Prevention &amp; Safety Guidelines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCAM_PREVENTION.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] p-6 sm:p-7 border border-[#D9E0E8] shadow-sm space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-black text-[#182230]">{tip.title}</h3>
                  <p className="text-xs text-[#5B6573] leading-relaxed">{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Callout */}
        <div className="bg-gradient-to-r from-[#001741] to-[#0B1F3A] rounded-[28px] p-8 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-black text-white">Have a Safety Question or Report?</h3>
            <p className="text-xs text-slate-300">
              Our 24/7 trust and safety team is available to assist with listing verification and dispute review.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-black shadow-md transition"
            >
              Contact Safety Team
            </Link>
            <Link
              href="/help"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold border border-white/20 transition"
            >
              Help Center
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
