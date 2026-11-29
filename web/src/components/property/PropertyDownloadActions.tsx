'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CalendarCheck, MessageSquare, ShieldCheck, Smartphone, QrCode, ArrowRight } from 'lucide-react';
import { AppDownloadModal } from '@/components/public/AppDownloadModal';

interface PropertyDownloadActionsProps {
  propertyTitle: string;
  formattedPrice: string;
}

export const PropertyDownloadActions: React.FC<PropertyDownloadActionsProps> = ({
  propertyTitle,
  formattedPrice,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'rent' | 'chat'>('rent');

  const handleOpenRent = () => {
    setModalMode('rent');
    setModalOpen(true);
  };

  const handleOpenChat = () => {
    setModalMode('chat');
    setModalOpen(true);
  };

  return (
    <>
      <div className="pt-2 space-y-2.5">
        {/* Primary Action Button: Schedule Physical Visit */}
        <Link
          href="/visits"
          className="w-full h-12 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-black flex items-center justify-center gap-2 shadow-md transition active:scale-95 cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4 text-[#F97316]" />
          <span>Book Free Physical Walkthrough</span>
        </Link>

        {/* Secondary Action Button: Direct Chat with Landlord */}
        <Link
          href="/chat"
          className="w-full h-12 rounded-xl bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#001741] border border-[#FED7AA] text-xs font-black flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-[#F97316]" />
          <span>Direct Chat with Verified Owner</span>
        </Link>

        {/* Quick App Store Link */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={handleOpenRent}
            className="text-[11px] text-[#F97316] hover:underline inline-flex items-center gap-1 font-bold cursor-pointer"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Scan QR or Download REHVO App &rarr;</span>
          </button>
        </div>
      </div>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="lg:hidden fixed bottom-14 left-0 right-0 z-30 bg-white/95 backdrop-blur-xl border-t border-[#D9E0E8] p-3 px-4 flex items-center justify-between gap-3 shadow-2xl">
        <div>
          <div className="text-[10px] font-bold text-[#5B6573] uppercase">Monthly Rent</div>
          <div className="text-lg font-black text-[#182230] tracking-tight">{formattedPrice}</div>
        </div>
        <Link
          href="/visits"
          className="flex-1 max-w-[200px] h-11 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5 text-[#F97316]" />
          <span>Book Walkthrough</span>
        </Link>
      </div>

      {/* App Download Modal */}
      <AppDownloadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          modalMode === 'rent'
            ? 'Rent on the REHVO App'
            : 'Chat with Landlord on App'
        }
        subtitle={
          modalMode === 'rent'
            ? 'To schedule a physical walkthrough, verify gate passes, and rent with verified listing, open or install the REHVO mobile app.'
            : 'Talk straight with verified homeowners without middlemen or intrusive third-party calls exclusively in the REHVO app.'
        }
        propertyTitle={propertyTitle}
      />
    </>
  );
};
