import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import {
  Sparkles,
  Zap,
  Wrench,
  Truck,
  Paintbrush,
  ShieldAlert,
  CheckCircle2,
  ShieldCheck,
  Clock,
  ArrowRight,
  CreditCard,
  Building2,
  FileCheck,
} from 'lucide-react';
import { constructSeoMetadata } from '@/lib/seo/metadata';
import { Breadcrumb } from '@/components/public/Breadcrumb';

export const metadata: Metadata = constructSeoMetadata({
  title: 'Home Services, Deep Cleaning & Shifting | REHVO Mumbai',
  description:
    'Book verified home cleaning, electrical repair, plumbing, painting, pest control, and packers & movers in Mumbai with upfront pricing.',
  canonicalUrl: 'https://rehvo.in/services',
});

const SERVICE_CATALOG = [
  {
    icon: Sparkles,
    title: 'Full Home Deep Cleaning',
    desc: 'Intensive scrubbing, degreasing of kitchen chimneys, bathroom descaling, and high-pressure steam sanitization.',
    price: 'From ₹1,499',
    features: ['Eco-friendly chemicals', 'Mechanized buffing', '3-4 hour turnaround'],
    color: '#001741',
  },
  {
    icon: Truck,
    title: 'Packers & Movers',
    desc: 'Stress-free intra-city home shifting across Mumbai, Navi Mumbai, and Thane with comprehensive transit insurance.',
    price: 'Free Quote',
    features: ['3-layer bubble packaging', 'Furniture assembly', 'Dedicated moving manager'],
    color: '#F97316',
  },
  {
    icon: Zap,
    title: 'Electrical & AC Services',
    desc: 'Certified electricians for switchboard replacement, fan installation, wiring health audits, and split AC servicing.',
    price: 'From ₹299',
    features: ['Standardized rate card', '30-day post-service warranty', 'Verified technicians'],
    color: '#2563EB',
  },
  {
    icon: Wrench,
    title: 'Plumbing & Water Solutions',
    desc: 'Rapid response for dripping taps, flush tank repairs, drain unblocking, and geyser installations.',
    price: 'From ₹299',
    features: ['Zero mess guarantee', 'Genuine spare parts', 'Available 7 days a week'],
    color: '#0D9488',
  },
  {
    icon: Paintbrush,
    title: 'Express Painting & Polish',
    desc: 'Wall touch-ups, rental move-out repainting, waterproofing coats, and wood polish by Asian Paints trained crews.',
    price: 'Custom Estimate',
    features: ['Laser area measurement', 'Dust-free sanding', 'Completed in 2 days'],
    color: '#D97706',
  },
  {
    icon: ShieldAlert,
    title: 'Certified Pest Control',
    desc: 'Odorless herbal gel treatments for cockroaches, anti-termite piping, and bed bug eradication with safety warranty.',
    price: 'From ₹899',
    features: ['Child & pet safe', '100% odorless gel', '6-month retreatment warranty'],
    color: '#DC2626',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-20">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-10 pb-16 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto">
          <Breadcrumb items={[{ name: 'Home Services', url: '/services' }]} />

          <div className="text-center max-w-3xl mx-auto mt-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/10 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border border-white/10">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>VERIFIED SERVICE PARTNER NETWORK</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Essential Home Services, <br />
              Delivered with Perfection.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto font-medium">
              Move-in essentials, financial freedom, digital tenancy agreements, and certified home maintenance across Mumbai.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 -mt-8 space-y-14">
        {/* Fintech Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-[24px] p-6 border border-[#D9E0E8] shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7ED] text-[#F97316] text-[10px] font-black uppercase tracking-wider">
                <span>Zero Deposit Pass</span>
              </div>
              <h3 className="text-lg font-black text-[#182230]">Zero Cash Deposit</h3>
              <p className="text-xs text-[#5B6573] leading-relaxed">
                Move into verified rental homes without locking in 6 to 10 months of heavy cash deposit. Low monthly guarantee fee backed by institutional surety.
              </p>
              <div className="pt-2 space-y-1.5 text-xs font-bold text-[#182230]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>0 upfront security lock-in</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Instant eligibility check</span>
                </div>
              </div>
            </div>
            <div className="pt-6">
              <Link
                href="/explore"
                className="w-full py-2.5 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-bold transition flex items-center justify-center gap-1 shadow-sm"
              >
                <span>Find Zero-Deposit Homes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#D9E0E8] shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-wider">
                <span>Rent Payments</span>
              </div>
              <h3 className="text-lg font-black text-[#182230]">Pay Rent &bull; Earn R-Cash</h3>
              <p className="text-xs text-[#5B6573] leading-relaxed">
                Pay your monthly apartment rent via UPI, Credit Card, or Net Banking and receive guaranteed 1% R-Cash coins credited instantly to your wallet.
              </p>
              <div className="pt-2 space-y-1.5 text-xs font-bold text-[#182230]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>1% R-Cash on every payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Automated rent payment receipts</span>
                </div>
              </div>
            </div>
            <div className="pt-6">
              <Link
                href="/rental"
                className="w-full py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold transition flex items-center justify-center gap-1 shadow-sm shadow-orange-950/20"
              >
                <span>Go to Rental Hub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#D9E0E8] shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-wider">
                <span>Govt Compliant</span>
              </div>
              <h3 className="text-lg font-black text-[#182230]">Digital Leave &amp; License</h3>
              <p className="text-xs text-[#5B6573] leading-relaxed">
                Legally binding e-stamped rental agreements under Maharashtra Rent Control Act with doorstep biometric verification and Mumbai Police intimation.
              </p>
              <div className="pt-2 space-y-1.5 text-xs font-bold text-[#182230]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Doorstep biometric scanning</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Direct police intimation dispatch</span>
                </div>
              </div>
            </div>
            <div className="pt-6">
              <Link
                href="/contact"
                className="w-full py-2.5 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-bold transition flex items-center justify-center gap-1 shadow-sm"
              >
                <span>Request Agreement Draft</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Home Maintenance Services Grid */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-black uppercase text-[#F97316] tracking-wider">
              On-Demand Home Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#182230]">
              Certified Care for Your Residence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATALOG.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] p-6 border border-[#D9E0E8] shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#FFF7ED] text-[#F97316] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-black text-[#182230]">{svc.price}</span>
                    </div>

                    <h3 className="text-base font-black text-[#182230]">{svc.title}</h3>
                    <p className="text-xs text-[#5B6573] leading-relaxed">{svc.desc}</p>

                    <div className="pt-2 space-y-1">
                      {svc.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-[11px] font-medium text-[#5B6573]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#D9E0E8] mt-4">
                    <Link
                      href="/contact"
                      className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
