'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  ShieldCheck,
  MapPin,
  Calendar,
  Sparkles,
  ArrowRight,
  Trash2,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { supabase } from '@/lib/supabase/client';
import { Property } from '@/lib/types';
import { getSafeImageUrl } from '@/lib/seo/slugs';

export default function FavoritesPage() {
  const { savedPropertyIds, toggleSaveProperty, isAuthenticated, isLoading: authLoading } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [zeroDepositOnly, setZeroDepositOnly] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const loadProperties = useCallback(async () => {
    if (savedPropertyIds.length === 0) {
      setProperties([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('properties')
        .select(`
          *,
          property_images (id, image_url, is_primary)
        `)
        .in('id', savedPropertyIds);

      if (data && !error) {
        setProperties(data as Property[]);
      }
    } catch (e) {
      console.warn('Error fetching saved properties:', e);
    } finally {
      setLoading(false);
    }
  }, [savedPropertyIds]);

  useEffect(() => {
    if (!authLoading) {
      loadProperties();
    }
  }, [authLoading, loadProperties]);

  const handleRemove = async (e: React.MouseEvent, propertyId: string) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleSaveProperty(propertyId);
    setProperties((prev) => prev.filter((p) => p.id !== propertyId));
    showToast('Removed from saved homes.');
  };

  const filteredProperties = properties.filter((p) => {
    if (!zeroDepositOnly) return true;
    return !p.deposit || p.deposit === 0;
  });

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
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-rose-300 text-xs font-bold backdrop-blur-md border border-white/10">
                <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                Shortlisted Properties
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F97316] text-white text-[11px] font-black uppercase tracking-wider">
                Renter Hub
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Saved Homes &amp; Flats
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Track shortlisted verified properties, compare deposits, and schedule visits directly.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setZeroDepositOnly((prev) => !prev)}
              className={`h-11 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                zeroDepositOnly
                  ? 'bg-[#F97316] text-white shadow-md'
                  : 'bg-white/10 hover:bg-white/15 text-white border border-white/20'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Zero Deposit Only</span>
            </button>

            <Link
              href="/explore"
              className="h-11 px-5 rounded-xl bg-white text-[#001741] hover:bg-slate-100 font-bold text-xs flex items-center gap-2 transition active:scale-95 shadow-sm"
            >
              <Compass className="w-4 h-4 text-[#F97316]" />
              <span>Explore More</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-[24px] border border-[#D9E0E8] overflow-hidden p-4 space-y-3 animate-pulse">
                <div className="h-48 bg-slate-200 rounded-2xl" />
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-12 text-center max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FFF7ED] text-[#F97316] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 fill-[#F97316]/20" />
            </div>
            <h3 className="text-lg font-black text-[#182230]">No Saved Homes Yet</h3>
            <p className="text-xs text-[#5B6573] mt-1 mb-6">
              Tap the heart icon on any verified property card to shortlist flats, apartments, and co-living spaces.
            </p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#001741] text-white text-xs font-bold shadow-md hover:bg-[#0B1F3A] transition"
            >
              <span>Explore Verified Homes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((p) => {
              const coverImg =
                p.property_images?.[0]?.image_url ||
                'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80';
              const priceFormatted = `₹${(p.price || 0).toLocaleString('en-IN')}`;

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-[24px] border border-[#D9E0E8] overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={getSafeImageUrl(coverImg)}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                          100% Verified
                        </span>
                        {(!p.deposit || p.deposit === 0) && (
                          <span className="px-2.5 py-1 rounded-full bg-[#F97316] text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                            Zero Deposit
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleRemove(e, p.id)}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-rose-500 flex items-center justify-center shadow-md transition active:scale-90"
                        title="Remove from saved"
                      >
                        <Heart className="w-4 h-4 fill-rose-500" />
                      </button>

                      <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#001741]/85 backdrop-blur-md text-white text-xs font-black">
                        {priceFormatted}/mo
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <h3 className="text-base font-black text-[#182230] leading-snug line-clamp-1">
                        {p.title}
                      </h3>
                      <p className="text-xs text-[#5B6573] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                        <span>{p.locality}, {p.city}</span>
                      </p>

                      <div className="flex items-center gap-3 pt-2 text-xs text-[#5B6573]">
                        <span>{p.bedrooms ? `${p.bedrooms} BHK` : 'Studio'}</span>
                        <span>&bull;</span>
                        <span>{p.area ? `${p.area} sq.ft` : '650 sq.ft'}</span>
                        <span>&bull;</span>
                        <span>{p.furnishing?.replace('_', ' ') || 'Furnished'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border-t border-[#D9E0E8] flex items-center justify-between gap-3">
                    <Link
                      href={`/property/${p.id}`}
                      className="text-xs font-bold text-[#001741] hover:underline"
                    >
                      View Details &rarr;
                    </Link>

                    <Link
                      href="/visits"
                      className="px-4 py-2 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Book Visit</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
