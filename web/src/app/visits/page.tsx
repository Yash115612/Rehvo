'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Building,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

interface ScheduledVisit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  locality: string;
  rent: number;
  date: string;
  timeSlot: string;
  status: 'CONFIRMED' | 'PENDING' | 'COMPLETED' | 'CANCELLED';
  ownerName: string;
  ownerPhone: string;
  notes?: string;
}

const INITIAL_VISITS: ScheduledVisit[] = [
  {
    id: 'visit-01',
    propertyId: 'prop-bandra-01',
    propertyTitle: 'The Grand Horizon Sea-View Luxury Apartment',
    propertyImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    locality: 'Bandra West, Mumbai',
    rent: 42000,
    date: 'Tomorrow, Nov 30',
    timeSlot: '02:00 PM - 04:30 PM',
    status: 'CONFIRMED',
    ownerName: 'Mr. Rajesh Sharma',
    ownerPhone: '+91 98201 54321',
    notes: 'Meeting at Tower B lobby. Key viewing with building concierge.',
  },
  {
    id: 'visit-02',
    propertyId: 'prop-andheri-02',
    propertyTitle: 'Sunny Heights Premium Sunlit Residence',
    propertyImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    locality: 'Lokhandwala, Andheri West, Mumbai',
    rent: 28500,
    date: 'Wednesday, Dec 02',
    timeSlot: '11:00 AM - 12:30 PM',
    status: 'PENDING',
    ownerName: 'Mrs. Priya Singhania',
    ownerPhone: '+91 98192 34567',
    notes: 'Requested slot awaiting homeowner approval.',
  },
];

export default function ScheduledVisitsPage() {
  const { user } = useAuth();
  const [visits, setVisits] = useState<ScheduledVisit[]>(INITIAL_VISITS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCancelVisit = (id: string) => {
    setVisits((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: 'CANCELLED' } : v))
    );
    showToast('Visit cancelled. Homeowner notified.');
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
                Verified Appointments
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F97316] text-white text-[11px] font-black uppercase tracking-wider">
                Visits Hub
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Scheduled Walkthroughs
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Direct homeowner walkthroughs with verified title deeds and zero brokerage.
            </p>
          </div>

          <Link
            href="/explore"
            className="h-11 px-5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-2 transition active:scale-95 shadow-md shadow-orange-950/30"
          >
            <Compass className="w-4 h-4 stroke-[2.5]" />
            <span>Schedule More Visits</span>
          </Link>
        </div>
      </section>

      {/* Content Container */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6">
        {visits.length === 0 ? (
          <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-12 text-center max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FFF7ED] text-[#F97316] flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-[#182230]">No Scheduled Visits</h3>
            <p className="text-xs text-[#5B6573] mt-1 mb-6">
              You haven&apos;t scheduled any in-person property walkthroughs yet. Explore verified listings and schedule a visit in 1 click.
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#001741] text-white text-xs font-bold shadow-md hover:bg-[#0B1F3A] transition"
            >
              <span>Explore Verified Homes</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visits.map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-[24px] border border-[#D9E0E8] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full">
                    <Image src={v.propertyImage} alt={v.propertyTitle} fill className="object-cover" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md backdrop-blur-md ${
                          v.status === 'CONFIRMED'
                            ? 'bg-emerald-600 text-white'
                            : v.status === 'PENDING'
                            ? 'bg-amber-500 text-white'
                            : 'bg-slate-700 text-white'
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#001741]/85 backdrop-blur-md text-white text-xs font-black">
                      ₹{v.rent.toLocaleString('en-IN')}/mo
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h4 className="text-base font-black text-[#182230] leading-snug">{v.propertyTitle}</h4>
                      <p className="text-xs text-[#5B6573] flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                        <span>{v.locality}</span>
                      </p>
                    </div>

                    {/* Schedule Time Box */}
                    <div className="p-3.5 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-[#182230] font-bold">
                        <Calendar className="w-4 h-4 text-[#001741]" />
                        <span>{v.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#5B6573]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{v.timeSlot}</span>
                      </div>
                    </div>

                    {/* Host Contact Box */}
                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#5B6573] block">Homeowner</span>
                        <span className="text-xs font-black text-[#182230]">{v.ownerName}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${v.ownerPhone}`}
                          className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#182230] flex items-center justify-center transition"
                          title="Call Owner"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <Link
                          href="/chat"
                          className="w-8 h-8 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white flex items-center justify-center transition shadow-2xs"
                          title="Chat in App"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {v.notes && (
                      <p className="text-[11px] text-[#5B6573] bg-slate-50 p-2.5 rounded-xl border border-[#D9E0E8]">
                        <strong>Notes:</strong> {v.notes}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-[#D9E0E8] flex items-center justify-between gap-3">
                  <Link
                    href={`/property/${v.propertyId}`}
                    className="text-xs font-bold text-[#001741] hover:underline"
                  >
                    View Property Details &rarr;
                  </Link>

                  {v.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={() => handleCancelVisit(v.id)}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700"
                    >
                      Cancel Visit
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
