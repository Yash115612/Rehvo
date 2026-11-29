'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Building,
  Users,
  FileText,
  Search,
  Filter,
  ArrowRight,
  TrendingUp,
  Download,
  Eye,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

interface PendingVerification {
  id: string;
  propertyTitle: string;
  ownerName: string;
  locality: string;
  rent: number;
  submittedDate: string;
  deedRef: string;
  status: 'PENDING_AUDIT' | 'APPROVED' | 'REJECTED';
}

interface DamageDispute {
  id: string;
  tenancyRef: string;
  propertyTitle: string;
  tenantName: string;
  ownerName: string;
  claimedAmount: number;
  escrowDeposit: number;
  disputeReason: string;
  status: 'UNDER_REVIEW' | 'MEDIATED' | 'ESCALATED';
}

const INITIAL_VERIFICATIONS: PendingVerification[] = [
  {
    id: 'ver-01',
    propertyTitle: 'Bandra Bayview 2BHK Sea Face',
    ownerName: 'Sunil Mehta',
    locality: 'Carter Road, Bandra West',
    rent: 55000,
    submittedDate: 'Today, 10:15 AM',
    deedRef: 'INDEX-II-MH-2024-99120',
    status: 'PENDING_AUDIT',
  },
  {
    id: 'ver-02',
    propertyTitle: 'Powai Lakefront Modern Studio',
    ownerName: 'Deepa Hegde',
    locality: 'Hiranandani Gardens, Powai',
    rent: 32000,
    submittedDate: 'Yesterday',
    deedRef: 'INDEX-II-MH-2023-44102',
    status: 'PENDING_AUDIT',
  },
];

const INITIAL_DISPUTES: DamageDispute[] = [
  {
    id: 'disp-01',
    tenancyRef: 'RH-TEN-7819',
    propertyTitle: 'The Grand Horizon Flat 402',
    tenantName: 'Siddharth Roy',
    ownerName: 'Mr. Rajesh Sharma',
    claimedAmount: 4500,
    escrowDeposit: 84000,
    disputeReason: 'Owner claimed touch-up paint deduction; tenant submitted move-in baseline photos showing pre-existing marks.',
    status: 'UNDER_REVIEW',
  },
];

export default function AdminConsolePage() {
  const { user } = useAuth();
  const [verifications, setVerifications] = useState<PendingVerification[]>(INITIAL_VERIFICATIONS);
  const [disputes, setDisputes] = useState<DamageDispute[]>(INITIAL_DISPUTES);
  const [activeTab, setActiveTab] = useState<'verifications' | 'disputes' | 'analytics'>('verifications');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleApprove = (id: string) => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: 'APPROVED' } : v))
    );
    showToast('Listing verified! Index-II badge granted and published.');
  };

  const handleReject = (id: string) => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: 'REJECTED' } : v))
    );
    showToast('Verification rejected. Feedback sent to owner.');
  };

  const handleMediate = (id: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: 'MEDIATED' } : d))
    );
    showToast('Dispute resolved in favor of tenant baseline evidence. Escrow funds refunded.');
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

      {/* Header */}
      <section className="bg-gradient-to-b from-[#001741] to-[#0B1F3A] text-white pt-8 pb-10 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-[10px] font-black uppercase tracking-wider">
                Platform Operations
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-xs font-bold">
                Admin Console
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              REHVO Command Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Title deed audits, move-in/out damage dispute mediation, and escrow safety integrity.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/seo"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold transition border border-white/15"
            >
              SEO Engine &rarr;
            </Link>
          </div>
        </div>

        {/* Operational Metrics */}
        <div className="max-w-[1280px] mx-auto mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Verified Listings</span>
            <span className="text-2xl font-black text-white mt-0.5 block">142</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Pending Title Audits</span>
            <span className="text-2xl font-black text-[#F97316] mt-0.5 block">{verifications.filter(v => v.status === 'PENDING_AUDIT').length}</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Active Escrow Tenancies</span>
            <span className="text-2xl font-black text-emerald-400 mt-0.5 block">38</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
            <span className="text-[11px] font-bold text-slate-300 uppercase block">Open Damage Disputes</span>
            <span className="text-2xl font-black text-rose-400 mt-0.5 block">{disputes.filter(d => d.status === 'UNDER_REVIEW').length}</span>
          </div>
        </div>

        {/* Tab switch */}
        <div className="max-w-[1280px] mx-auto mt-6 flex items-center gap-1.5 border-b border-white/10 pb-0.5">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition ${
              activeTab === 'verifications'
                ? 'bg-white text-[#001741]'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Listing Verifications
          </button>
          <button
            onClick={() => setActiveTab('disputes')}
            className={`px-4 py-2.5 rounded-t-xl text-xs font-bold transition ${
              activeTab === 'disputes'
                ? 'bg-white text-[#001741]'
                : 'text-white/80 hover:text-white'
            }`}
          >
            Damage Protection Disputes
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6">
        {activeTab === 'verifications' && (
          <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-[#182230]">Pending Deed Audits</h3>
              <span className="text-xs text-[#5B6573]">Verification SLA: 4 Hours</span>
            </div>

            <div className="divide-y divide-[#D9E0E8]">
              {verifications.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-black text-[#182230]">{item.propertyTitle}</h4>
                      <span
                        className={`text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          item.status === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'REJECTED'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B6573]">
                      Owner: <strong>{item.ownerName}</strong> &bull; {item.locality} &bull; ₹{item.rent.toLocaleString('en-IN')}/mo
                    </p>
                    <p className="text-[11px] font-mono text-[#5B6573]">
                      Govt Index-II: {item.deedRef} &bull; Submitted {item.submittedDate}
                    </p>
                  </div>

                  {item.status === 'PENDING_AUDIT' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleReject(item.id)}
                        className="px-3.5 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApprove(item.id)}
                        className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
                      >
                        Approve &amp; Verify
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'disputes' && (
          <div className="bg-white rounded-[24px] border border-[#D9E0E8] p-5 sm:p-6 shadow-sm">
            <h3 className="text-base font-black text-[#182230] mb-4">Damage Protection Dispute Mediation</h3>
            <div className="space-y-4">
              {disputes.map((d) => (
                <div key={d.id} className="p-4 rounded-2xl bg-[#F5F7FA] border border-[#D9E0E8] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-black text-[#182230]">{d.propertyTitle}</h4>
                      <p className="text-xs text-[#5B6573]">
                        Tenancy: {d.tenancyRef} &bull; Tenant: {d.tenantName} &bull; Owner: {d.ownerName}
                      </p>
                    </div>
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-200 self-start sm:self-auto">
                      {d.status}
                    </span>
                  </div>

                  <p className="text-xs text-[#182230] bg-white p-3 rounded-xl border border-[#D9E0E8]">
                    <strong>Claim:</strong> {d.disputeReason} (Amount: ₹{d.claimedAmount.toLocaleString('en-IN')})
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-bold text-emerald-700">
                      Escrow Deposit Protected: ₹{d.escrowDeposit.toLocaleString('en-IN')}
                    </span>
                    {d.status === 'UNDER_REVIEW' && (
                      <button
                        type="button"
                        onClick={() => handleMediate(d.id)}
                        className="px-4 py-2 rounded-xl bg-[#001741] hover:bg-[#0B1F3A] text-white text-xs font-bold transition shadow-sm"
                      >
                        Enforce Move-in Baseline &amp; Refund Escrow
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
