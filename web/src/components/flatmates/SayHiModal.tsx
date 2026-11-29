'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import {
  X,
  Sparkles,
  Smartphone,
  QrCode,
  ShieldCheck,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { PublicFlatmate } from '@/lib/seo/types';
import { RehvoImage } from '@/components/ui/RehvoImage';

interface SayHiModalProps {
  flatmate: PublicFlatmate | null;
  isOpen: boolean;
  onClose: () => void;
}

export const SayHiModal: React.FC<SayHiModalProps> = ({ flatmate, isOpen, onClose }) => {
  // Prevent body scroll when open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !flatmate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#001741]/60 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-white rounded-[32px] p-6 sm:p-7 shadow-2xl border border-stone-200/90 space-y-5 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#001741] cursor-pointer transition"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Flatmate Header */}
        <div className="flex items-center gap-3.5 pt-1">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden bg-[#F1F5F9] border border-stone-200 shadow-xs shrink-0">
            <RehvoImage
              src={flatmate.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80'}
              alt={flatmate.name}
              fill
              fallbackCategory="flatmate"
              className="object-cover"
              sizes="56px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EBF5F0] text-[#3C8D68] text-[10.5px] font-black mb-1">
              <Sparkles className="w-3 h-3" />
              <span>Verified Flatmate</span>
            </div>
            <h3 className="text-lg font-black text-[#001741] truncate">{flatmate.name}</h3>
            <p className="text-xs text-[#64748B] font-semibold truncate">{flatmate.locality}, Mumbai</p>
          </div>
        </div>

        {/* Action Header */}
        <div className="bg-gradient-to-r from-[#001741] to-[#0B1F3A] p-4 rounded-2xl text-white space-y-1">
          <div className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Connect with {flatmate.name.split(' ')[0]}</span>
          </div>
          <p className="text-xs text-slate-200 font-medium leading-relaxed">
            Message directly with 100% verified KYC identity. No middlemen or broker interference.
          </p>
        </div>

        {/* Web App Direct Chat Action */}
        <div className="space-y-2">
          <Link
            href="/chat"
            onClick={onClose}
            className="w-full h-11 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition shadow-md shadow-orange-950/20 active:scale-95"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Start Direct Chat in Web App</span>
          </Link>
        </div>

        {/* QR Code Section */}
        <div className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-xl p-1.5 border border-[#D9E0E8] shadow-xs flex items-center justify-center shrink-0">
            <QrCode className="w-full h-full text-[#001741]" />
          </div>
          <div className="space-y-0.5">
            <div className="text-[11px] font-black text-[#F97316] uppercase tracking-wider flex items-center gap-1">
              <Smartphone className="w-3 h-3" />
              <span>Mobile App Sync</span>
            </div>
            <div className="text-xs font-black text-[#182230]">
              Instant Push Notifications
            </div>
            <p className="text-[11px] text-[#5B6573] leading-tight">
              Scan with phone to receive instant WhatsApp &amp; mobile alerts.
            </p>
          </div>
        </div>

        {/* Store Links */}
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="https://apps.apple.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-3 rounded-xl bg-[#001741] hover:bg-black text-white flex items-center justify-center gap-2 text-xs font-bold transition shadow-sm active:scale-98"
          >
            <span className="text-[11px] font-black">App Store</span>
          </a>
          <a
            href="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-3 rounded-xl bg-[#001741] hover:bg-black text-white flex items-center justify-center gap-2 text-xs font-bold transition shadow-sm active:scale-98"
          >
            <span className="text-[11px] font-black">Google Play</span>
          </a>
        </div>

        {/* Go to download page */}
        <Link
          href="/download"
          onClick={onClose}
          className="w-full h-11 rounded-xl bg-[#0F766E] hover:bg-[#064E3B] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition shadow-sm"
        >
          <span>Download REHVO App</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
