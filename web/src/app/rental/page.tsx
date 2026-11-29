'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  CreditCard,
  FileText,
  Download,
  MessageCircle,
  Phone,
  Calendar,
  AlertTriangle,
  Plus,
  CheckCircle2,
  Clock,
  ChevronRight,
  Sparkles,
  KeyRound,
  Coins,
  Camera,
  X,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

interface MaintenanceTicket {
  id: string;
  category: 'Plumbing' | 'Electrical' | 'Appliance' | 'Carpentry' | 'Painting';
  title: string;
  description: string;
  status: 'SUBMITTED' | 'IN_PROGRESS' | 'RESOLVED';
  date: string;
  priority: 'NORMAL' | 'URGENT';
}

interface PaymentRecord {
  id: string;
  month: string;
  amount: number;
  date: string;
  transactionRef: string;
  receiptNumber: string;
  status: 'PAID' | 'PENDING';
  cashback: number;
}

const INITIAL_PROPERTY = {
  id: 'prop-bandra-horizon-402',
  name: 'The Grand Horizon Sea-View Residence',
  unit: 'Flat 402, 4th Floor, Tower B',
  locality: 'Bandra West, Mumbai',
  propertyType: '3 BHK • 1,450 sq.ft • Fully Furnished',
  imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80',
  monthlyRent: 42000,
  depositAmount: 84000,
  leaseStart: '01 Nov 2026',
  leaseEnd: '31 Oct 2027',
  nextDueDate: '05 Dec 2026',
  daysRemaining: 6,
  ownerName: 'Mr. Rajesh Sharma',
  ownerPhone: '+91 98201 54321',
  moveInOtp: '482910',
  moveOutOtp: 'Pending Notice',
};

const INITIAL_ROOM_CONDITIONS = [
  { room: 'Living Room', condition: 'Pristine', items: 'Hardwood floor, Italian couch, Samsung OLED TV, Daikin AC', verified: true },
  { room: 'Master Bedroom', condition: 'Verified Pristine', items: 'King bed, custom walnut wardrobe, AC, ensuite bath', verified: true },
  { room: 'Modular Kitchen', condition: 'Pristine', items: 'Faber chimney, Hafele hob, Bosch dishwasher, piped gas', verified: true },
  { room: 'Bathrooms (x3)', condition: 'Certified', items: 'Jaquar fittings, AO Smith geyser, zero seepage confirmed', verified: true },
];

const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-01',
    month: 'November 2026',
    amount: 42000,
    date: '05 Nov 2026',
    transactionRef: 'RH-TXN-892144',
    receiptNumber: 'RCP-2026-11-402',
    status: 'PAID',
    cashback: 420,
  },
  {
    id: 'pay-02',
    month: 'October 2026',
    amount: 42000,
    date: '05 Oct 2026',
    transactionRef: 'RH-TXN-781923',
    receiptNumber: 'RCP-2026-10-402',
    status: 'PAID',
    cashback: 420,
  },
];

const INITIAL_TICKETS: MaintenanceTicket[] = [
  {
    id: 't-101',
    category: 'Plumbing',
    title: 'Balcony water tap pressure slow',
    description: 'The exterior utility tap flow is low after building maintenance.',
    status: 'RESOLVED',
    date: '14 Nov 2026',
    priority: 'NORMAL',
  },
  {
    id: 't-102',
    category: 'Electrical',
    title: 'AC scheduled filter cleaning',
    description: 'Routine quarterly servicing for master bedroom Daikin inverter unit.',
    status: 'IN_PROGRESS',
    date: '24 Nov 2026',
    priority: 'NORMAL',
  },
];

export default function RentalDashboardPage() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'inspection' | 'maintenance' | 'payments' | 'lease'>('overview');
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(INITIAL_TICKETS);
  const [payments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [newTicketCategory, setNewTicketCategory] = useState<MaintenanceTicket['category']>('Plumbing');
  const [newTicketTitle, setNewTicketTitle] = useState('');
  const [newTicketDesc, setNewTicketDesc] = useState('');
  const [hasActiveRental, setHasActiveRental] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketTitle.trim()) return;

    const created: MaintenanceTicket = {
      id: `t-${Date.now()}`,
      category: newTicketCategory,
      title: newTicketTitle,
      description: newTicketDesc,
      status: 'SUBMITTED',
      date: 'Today',
      priority: 'NORMAL',
    };
    setTickets([created, ...tickets]);
    setNewTicketTitle('');
    setNewTicketDesc('');
    setIsReportModalOpen(false);
    showToast('Maintenance request submitted! Concierge technician notified.');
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
                Active Tenancy Guarantee
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F97316] text-white text-[11px] font-black uppercase tracking-wider">
                Renter Hub
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              My Rental Workspace
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Manage your lease, verified baseline condition, maintenance tickets, and rent rewards.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* R-Cash Coin Capsule */}
            <div className="bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-2xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-md">
                <Coins className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-300 tracking-wider block">
                  R-Cash Coins
                </span>
                <span className="text-base font-black text-white">840 Coins</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsReportModalOpen(true)}
              className="h-11 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-2 transition active:scale-95 shadow-md shadow-orange-950/30"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Report Issue</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="max-w-[1280px] mx-auto mt-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-white/10 pb-0.5">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'inspection', label: 'Move-in Condition & OTP' },
            { id: 'maintenance', label: `Maintenance (${tickets.filter((t) => t.status !== 'RESOLVED').length})` },
            { id: 'payments', label: 'Rent Payments' },
            { id: 'lease', label: 'Lease Agreement' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-[#001741] shadow-sm'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6">
        {/* ===================================================================
            TAB 1: OVERVIEW
           =================================================================== */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Active Property Card & Actions */}
            <div className="lg:col-span-2 space-y-6">
              {/* Primary Tenancy Card */}
              <div className="bg-white rounded-[24px] border border-[#D9E0E8] overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="relative h-48 sm:h-64 w-full">
                  <Image
                    src={INITIAL_PROPERTY.imageUrl}
                    alt={INITIAL_PROPERTY.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001741]/90 via-[#001741]/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1 shadow-md">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Active Tenancy
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#001741]/80 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                      {INITIAL_PROPERTY.unit}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h2 className="text-xl sm:text-2xl font-black text-white drop-shadow-sm">{INITIAL_PROPERTY.name}</h2>
                    <p className="text-xs sm:text-sm text-white/90 mt-0.5 font-medium drop-shadow-xs">{INITIAL_PROPERTY.locality}</p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-[#D9E0E8]">
                  <div>
                    <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Monthly Rent</span>
                    <span className="text-lg font-black text-[#182230]">₹{INITIAL_PROPERTY.monthlyRent.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Security Deposit</span>
                    <span className="text-lg font-black text-[#182230]">₹{INITIAL_PROPERTY.depositAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Next Due Date</span>
                    <span className="text-lg font-black text-[#F97316]">{INITIAL_PROPERTY.nextDueDate}</span>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Lease Term</span>
                    <span className="text-xs font-black text-[#182230]">11 Months</span>
                  </div>
                </div>

                {/* Quick Actions Bar */}
                <div className="p-4 sm:p-5 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold text-[#5B6573]">
                      Due in <strong className="text-[#182230]">{INITIAL_PROPERTY.daysRemaining} days</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('payments')}
                      className="px-4 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-sm transition"
                    >
                      Pay Rent (Get 1% R-Cash)
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('lease')}
                      className="px-3.5 py-2 rounded-xl bg-white border border-[#D9E0E8] text-[#182230] hover:bg-slate-100 text-xs font-bold transition"
                    >
                      View Lease
                    </button>
                  </div>
                </div>
              </div>

              {/* Maintenance Summary Card */}
              <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-black text-[#182230]">Maintenance &amp; Repairs</h3>
                    <p className="text-xs text-[#5B6573]">24/7 SLA Resolution by Certified REHVO Technicians</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('maintenance')}
                    className="text-xs font-bold text-[#F97316] hover:underline"
                  >
                    View All Tickets &rarr;
                  </button>
                </div>

                <div className="space-y-3">
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className="p-3.5 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white border border-[#D9E0E8] flex items-center justify-center font-bold text-xs text-[#182230] shadow-2xs">
                          {t.category.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#182230]">{t.title}</p>
                          <span className="text-[11px] text-[#5B6573]">{t.category} • {t.date}</span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                          t.status === 'RESOLVED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : t.status === 'IN_PROGRESS'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-blue-50 text-blue-700 border border-blue-200'
                        }`}
                      >
                        {t.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Landlord & Protection Guarantees */}
            <div className="space-y-6">
              {/* Landlord Contact Capsule */}
              <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#5B6573] block mb-3">
                  Property Owner Contact
                </span>
                <div className="flex items-center gap-3 pb-4 border-b border-[#D9E0E8]">
                  <div className="w-12 h-12 rounded-2xl bg-[#001741] text-white flex items-center justify-center font-black text-base shadow-sm">
                    {INITIAL_PROPERTY.ownerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-[#182230]">{INITIAL_PROPERTY.ownerName}</h4>
                    <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Index-II Verified Owner
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-2">
                  <a
                    href={`tel:${INITIAL_PROPERTY.ownerPhone}`}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Owner</span>
                  </a>
                  <Link
                    href="/chat"
                    className="flex-1 py-2.5 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Chat in App</span>
                  </Link>
                </div>
              </div>

              {/* Handover OTP Verification Card */}
              <div className="bg-gradient-to-br from-[#001741] to-[#0B1F3A] rounded-[24px] p-5 sm:p-6 text-white shadow-md">
                <div className="flex items-center gap-2 mb-2">
                  <KeyRound className="w-4 h-4 text-[#F97316]" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-300">
                    Handover Security Key
                  </span>
                </div>
                <h4 className="text-base font-black text-white">Move-in Handover OTP</h4>
                <p className="text-xs text-slate-200 mt-1">
                  Share this 6-digit OTP with your owner upon taking key possession to confirm handover.
                </p>

                <div className="mt-4 p-3 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-between">
                  <span className="text-2xl font-mono font-black tracking-widest text-[#F97316]">
                    {INITIAL_PROPERTY.moveInOtp}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    Active Verified
                  </span>
                </div>
              </div>

              {/* REHVO Escrow Protection Badge */}
              <div className="bg-[#FFF7ED] rounded-[24px] border border-[#FED7AA] p-5">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#F97316] text-white flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#001741]">REHVO Deposit Escrow</h4>
                    <p className="text-[11px] text-[#5B6573] mt-0.5 leading-relaxed">
                      Your ₹84,000 security deposit is protected under the REHVO Dual-OTP dispute mechanism. Deposit cannot be deducted without your explicit inspection sign-off.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 2: MOVE-IN CONDITION & OTP HANDOVER
           =================================================================== */}
        {activeTab === 'inspection' && (
          <div className="space-y-6">
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#D9E0E8]">
                <div>
                  <h3 className="text-lg font-black text-[#182230]">Room-by-Room Move-in Condition Baseline</h3>
                  <p className="text-xs text-[#5B6573]">
                    Immutable condition checklist captured and agreed by both parties before key release.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Baseline photos & inspection report exported!')}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] text-xs font-bold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Signed Baseline</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {INITIAL_ROOM_CONDITIONS.map((r, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-black text-[#182230]">{r.room}</span>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {r.condition}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B6573] leading-relaxed">{r.items}</p>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#5B6573]">
                      <Camera className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>4 high-res photos verified &bull; Timestamped</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Handover Dual OTP Protocol Details */}
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-slate-50 border border-[#D9E0E8]">
                <div className="flex items-center gap-2 text-[#001741] font-black text-sm mb-1">
                  <KeyRound className="w-4 h-4 text-[#F97316]" />
                  <span>Move-In Handover OTP</span>
                </div>
                <p className="text-xs text-[#5B6573] mb-3">
                  Delivered to renter. Owner inputs this code into their REHVO Owner Console on the day of physical handover to activate tenancy.
                </p>
                <div className="p-3 bg-white rounded-xl border border-dashed border-[#D9E0E8] flex items-center justify-between">
                  <span className="text-xl font-mono font-bold text-[#001741]">{INITIAL_PROPERTY.moveInOtp}</span>
                  <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    VERIFIED &amp; ACCEPTED
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-[#D9E0E8]">
                <div className="flex items-center gap-2 text-[#001741] font-black text-sm mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Move-Out Deposit Closure OTP</span>
                </div>
                <p className="text-xs text-[#5B6573] mb-3">
                  Delivered to owner upon end-of-lease move-out inspection. Renter enters this code to trigger automated deposit refund from escrow.
                </p>
                <div className="p-3 bg-white rounded-xl border border-dashed border-[#D9E0E8] flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#5B6573]">Pending 30-Day Notice</span>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    ACTIVE LEASE
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 3: MAINTENANCE TICKETS
           =================================================================== */}
        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#D9E0E8]">
                <div>
                  <h3 className="text-lg font-black text-[#182230]">Maintenance Tickets &amp; Service SLAs</h3>
                  <p className="text-xs text-[#5B6573]">
                    Requests are assigned directly to REHVO certified home service partners with real-time tracking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Raise New Ticket</span>
                </button>
              </div>

              <div className="divide-y divide-[#D9E0E8] mt-4">
                {tickets.map((t) => (
                  <div key={t.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[#182230]">{t.title}</span>
                        <span
                          className={`text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            t.status === 'RESOLVED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : t.status === 'IN_PROGRESS'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {t.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-[#5B6573]">{t.description}</p>
                      <span className="text-[11px] text-[#5B6573] block">
                        Category: <strong>{t.category}</strong> &bull; Submitted {t.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        href="/chat"
                        className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] text-xs font-bold transition flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Support Chat</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 4: RENT PAYMENTS & RECEIPTS
           =================================================================== */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            {/* Pay Now Banner */}
            <div className="bg-gradient-to-r from-[#001741] to-[#0B1F3A] rounded-[24px] p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
              <div>
                <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider block">
                  Upcoming Rent Due
                </span>
                <h3 className="text-2xl font-black text-white mt-0.5">₹42,000 for December 2026</h3>
                <p className="text-xs text-slate-200 mt-1">
                  Due on December 5, 2026 &bull; Pay with Credit Card, UPI or Net Banking to earn 420 R-Cash Coins.
                </p>
              </div>

              <button
                type="button"
                onClick={() => showToast('Payment gateway opening... 1% R-Cash will be credited!')}
                className="h-11 px-6 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-black text-xs transition active:scale-95 shadow-md shadow-orange-950/40 whitespace-nowrap"
              >
                Pay ₹42,000 Now
              </button>
            </div>

            {/* Payment History Table */}
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
              <h3 className="text-base font-black text-[#182230] mb-4">Payment History &amp; Official Receipts</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#D9E0E8] text-[#5B6573]">
                      <th className="pb-3 font-bold uppercase text-[10px]">Month</th>
                      <th className="pb-3 font-bold uppercase text-[10px]">Date Paid</th>
                      <th className="pb-3 font-bold uppercase text-[10px]">Amount</th>
                      <th className="pb-3 font-bold uppercase text-[10px]">Reference</th>
                      <th className="pb-3 font-bold uppercase text-[10px]">Cashback</th>
                      <th className="pb-3 font-bold uppercase text-[10px] text-right">Receipt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D9E0E8]">
                    {payments.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 font-bold text-[#182230]">{p.month}</td>
                        <td className="py-3.5 text-[#5B6573]">{p.date}</td>
                        <td className="py-3.5 font-black text-[#182230]">₹{p.amount.toLocaleString('en-IN')}</td>
                        <td className="py-3.5 font-mono text-[11px] text-[#5B6573]">{p.transactionRef}</td>
                        <td className="py-3.5">
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                            +{p.cashback} Coins
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => showToast(`Downloaded receipt ${p.receiptNumber} (PDF)`)}
                            className="inline-flex items-center gap-1 text-[#F97316] hover:underline font-bold text-xs"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>PDF</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 5: LEASE AGREEMENT
           =================================================================== */}
        {activeTab === 'lease' && (
          <div className="space-y-6">
            <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D9E0E8]">
                <div>
                  <h3 className="text-lg font-black text-[#182230]">Digital Leave &amp; License Agreement</h3>
                  <p className="text-xs text-[#5B6573]">
                    Govt. e-Stamped &bull; Aadhaar e-Signed &bull; Registered under Maharashtra Rent Control Act
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => showToast('Downloading registered agreement PDF with stamp certificate...')}
                  className="px-4 py-2.5 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-bold flex items-center gap-2 transition shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Agreement PDF</span>
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8]">
                  <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Stamp Duty Ref</span>
                  <span className="text-sm font-black text-[#182230]">MH-STAMP-2026-8812</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8]">
                  <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Registration Status</span>
                  <span className="text-sm font-black text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Biometrics Complete
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8]">
                  <span className="text-[11px] font-bold text-[#5B6573] block uppercase">Notice Period</span>
                  <span className="text-sm font-black text-[#182230]">30 Days Prior Notice</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Report Issue Modal */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#001741]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[24px] border border-[#D9E0E8] w-full max-w-lg p-6 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9E0E8]">
              <div>
                <h3 className="text-base font-black text-[#182230]">Report Maintenance Issue</h3>
                <p className="text-xs text-[#5B6573]">Technician assigned within 2 hours under REHVO SLA</p>
              </div>
              <button
                type="button"
                onClick={() => setIsReportModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-[#182230] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateTicket} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#182230] block mb-1">Issue Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Plumbing', 'Electrical', 'Appliance', 'Carpentry', 'Painting'] as const).map((cat) => (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => setNewTicketCategory(cat)}
                      className={`py-2 rounded-xl text-xs font-bold border transition ${
                        newTicketCategory === cat
                          ? 'bg-[#FFF7ED] border-[#F97316] text-[#F97316]'
                          : 'bg-white border-[#D9E0E8] text-[#5B6573] hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#182230] block mb-1">Issue Headline</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Master bathroom water geyser not heating"
                  value={newTicketTitle}
                  onChange={(e) => setNewTicketTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#182230] block mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe when the issue started and any specific timing preferences..."
                  value={newTicketDesc}
                  onChange={(e) => setNewTicketDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D9E0E8] text-xs focus:outline-none focus:border-[#F97316]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-[#D9E0E8] text-xs font-bold text-[#5B6573] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-bold shadow-md shadow-orange-950/20"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
