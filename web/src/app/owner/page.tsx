'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Building,
  Users,
  Eye,
  Calendar,
  CreditCard,
  ShieldCheck,
  TrendingUp,
  MessageCircle,
  Phone,
  CheckCircle2,
  ChevronRight,
  Plus,
  KeyRound,
  Clock,
  AlertCircle,
  ExternalLink,
  Edit,
  PauseCircle,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

interface OwnerProperty {
  id: string;
  title: string;
  unit: string;
  locality: string;
  rent: number;
  deposit: number;
  status: 'ACTIVE' | 'OCCUPIED' | 'DRAFT';
  views: number;
  enquiries: number;
  imageUrl: string;
  tenantName?: string;
  isVerified: boolean;
}

interface OwnerLead {
  id: string;
  name: string;
  profession: string;
  propertyTitle: string;
  date: string;
  status: 'Visit Scheduled' | 'Inquired' | 'Offer Submitted';
  phone: string;
}

const INITIAL_PROPERTIES: OwnerProperty[] = [
  {
    id: 'prop-01',
    title: 'The Grand Horizon Sea-View Luxury Apartment',
    unit: 'Flat 402, 4th Floor',
    locality: 'Bandra West, Mumbai',
    rent: 42000,
    deposit: 84000,
    status: 'OCCUPIED',
    views: 312,
    enquiries: 14,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80',
    tenantName: 'Siddharth Roy (Software Architect)',
    isVerified: true,
  },
  {
    id: 'prop-02',
    title: 'Sunny Heights Premium Sunlit Residence',
    unit: 'Flat 804, 8th Floor',
    locality: 'Andheri West, Mumbai',
    rent: 28500,
    deposit: 57000,
    status: 'ACTIVE',
    views: 173,
    enquiries: 8,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
    isVerified: true,
  },
];

const INITIAL_LEADS: OwnerLead[] = [
  {
    id: 'lead-01',
    name: 'Siddharth Roy',
    profession: 'Software Architect at Atlassian',
    propertyTitle: 'The Grand Horizon Sea-View Luxury Apartment',
    date: 'Today, 2:30 PM',
    status: 'Visit Scheduled',
    phone: '+91 98765 43210',
  },
  {
    id: 'lead-02',
    name: 'Meera Iyer',
    profession: 'Creative Director at Dentsu',
    propertyTitle: 'Sunny Heights Premium Sunlit Residence',
    date: 'Yesterday',
    status: 'Inquired',
    phone: '+91 98192 34567',
  },
  {
    id: 'lead-03',
    name: 'Anand Kulkarni',
    profession: 'Senior Product Manager at Razorpay',
    propertyTitle: 'Sunny Heights Premium Sunlit Residence',
    date: '2 days ago',
    status: 'Offer Submitted',
    phone: '+91 98331 98765',
  },
];

export default function OwnerDashboardPage() {
  const { user, profile } = useAuth();
  const [properties, setProperties] = useState<OwnerProperty[]>(INITIAL_PROPERTIES);
  const [leads, setLeads] = useState<OwnerLead[]>(INITIAL_LEADS);
  const [handoverInputOtp, setHandoverInputOtp] = useState('');
  const [otpVerificationState, setOtpVerificationState] = useState<'idle' | 'success' | 'error'>('idle');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (handoverInputOtp.trim() === '482910') {
      setOtpVerificationState('success');
      showToast('Key possession verified! Tenancy activated and escrow security locked.');
    } else {
      setOtpVerificationState('error');
      showToast('Invalid OTP code. Please check with your tenant.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#182230] pb-24 md:pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-[#001741] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-8 pb-10 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold backdrop-blur-md border border-white/10">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Zero Brokerage Host
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F97316] text-white text-[11px] font-black uppercase tracking-wider">
                Owner Workspace
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Owner Management Hub
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Oversee your property portfolio, inspect tenant leads, and verify handover keys with instant security.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/list-property"
              className="h-11 px-5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-2 transition active:scale-95 shadow-md shadow-orange-950/30"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>+ Post New Property</span>
            </Link>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="max-w-[1280px] mx-auto mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Active Listings</span>
            <span className="text-2xl font-black text-white mt-0.5 block">2</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Total Views</span>
            <span className="text-2xl font-black text-white mt-0.5 block">485</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Tenant Leads</span>
            <span className="text-2xl font-black text-[#F97316] mt-0.5 block">5</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Scheduled Visits</span>
            <span className="text-2xl font-black text-white mt-0.5 block">3</span>
          </div>
          <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Monthly Rent</span>
            <span className="text-2xl font-black text-emerald-400 mt-0.5 block">₹70,500</span>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Properties & Handover Verification */}
          <div className="lg:col-span-2 space-y-6">
            {/* Handover OTP Verification Widget */}
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <KeyRound className="w-5 h-5 text-[#F97316]" />
                <h3 className="text-base font-black text-[#182230]">Move-in Handover OTP Verification</h3>
              </div>
              <p className="text-xs text-[#5B6573] leading-relaxed">
                Enter the 6-digit handover OTP provided by the tenant during the physical key exchange to officially record possession and activate the tenancy.
              </p>

              <form onSubmit={handleVerifyOtp} className="mt-4 flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit OTP (e.g. 482910)"
                  value={handoverInputOtp}
                  onChange={(e) => setHandoverInputOtp(e.target.value)}
                  className="w-full sm:w-64 px-4 py-2.5 rounded-xl border border-[#D9E0E8] font-mono text-center text-sm font-bold tracking-widest focus:outline-none focus:border-[#F97316]"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white font-bold text-xs shadow-sm transition"
                >
                  Verify Handover
                </button>
              </form>

              {otpVerificationState === 'success' && (
                <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Handover Verified! Tenancy #RH-402 is officially registered and active.</span>
                </div>
              )}
            </div>

            {/* Properties List */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-[#182230]">My Property Inventory ({properties.length})</h3>
                <Link href="/list-property" className="text-xs font-bold text-[#F97316] hover:underline">
                  + Add another listing
                </Link>
              </div>

              {properties.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-[24px] border border-[#D9E0E8] overflow-hidden shadow-sm hover:shadow-md transition p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                >
                  <div className="relative h-28 w-full sm:w-36 rounded-2xl overflow-hidden shrink-0">
                    <Image src={p.imageUrl} alt={p.title} fill className="object-cover" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-[#001741]/80 text-white backdrop-blur-sm">
                      {p.status}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-black text-[#182230] truncate">{p.title}</h4>
                      {p.isVerified && <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </div>
                    <p className="text-xs text-[#5B6573]">{p.unit} &bull; {p.locality}</p>
                    <div className="flex items-center gap-3 pt-1">
                      <span className="text-xs font-black text-[#182230]">₹{p.rent.toLocaleString('en-IN')}/mo</span>
                      <span className="text-[11px] text-[#5B6573]">&bull; Deposit: ₹{p.deposit.toLocaleString('en-IN')}</span>
                      <span className="text-[11px] text-[#5B6573]">&bull; {p.views} Views</span>
                    </div>
                    {p.tenantName && (
                      <p className="text-[11px] text-emerald-700 font-bold pt-1">
                        Occupied by: {p.tenantName}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#D9E0E8]">
                    <Link
                      href={`/property/${p.id}`}
                      className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View</span>
                    </Link>
                    <Link
                      href="/list-property"
                      className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl bg-white border border-[#D9E0E8] text-[#182230] hover:bg-slate-50 text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Col: Verified Tenant Leads */}
          <div className="space-y-6">
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-black text-[#182230]">Recent Tenant Enquiries</h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  100% KYC Verified
                </span>
              </div>

              <div className="divide-y divide-[#D9E0E8]">
                {leads.map((lead) => (
                  <div key={lead.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="text-xs font-black text-[#182230]">{lead.name}</h5>
                        <p className="text-[11px] text-[#5B6573]">{lead.profession}</p>
                      </div>
                      <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[#F97316] border border-[#FED7AA]">
                        {lead.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#5B6573] truncate">For: {lead.propertyTitle}</p>

                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={`tel:${lead.phone}`}
                        className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#182230] text-[11px] font-bold flex items-center justify-center gap-1 transition"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Call</span>
                      </a>
                      <Link
                        href="/chat"
                        className="flex-1 py-1.5 rounded-lg bg-[#001741] hover:bg-[#0B1F3A] text-white text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>Chat</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Owner Benefits Box */}
            <div className="bg-[#FFF7ED] rounded-[24px] border border-[#FED7AA] p-5">
              <h4 className="text-xs font-black text-[#001741] mb-1">REHVO Zero Brokerage Promise</h4>
              <p className="text-[11px] text-[#5B6573] leading-relaxed">
                Connect directly with corporate professionals from top tech firms, banks, and creative studios. Guaranteed rent protection and digital police verification included.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
