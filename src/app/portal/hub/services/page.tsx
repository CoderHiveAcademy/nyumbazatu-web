'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, Sparkles, DollarSign, Users, ShoppingCart, BarChart2 } from 'lucide-react';
import { Toaster } from 'sonner';

const SERVICES = [
  { id: 'hospitality', label: 'Hospitality Management', desc: 'Bookings, rooms, guests, housekeeping', icon: <Sparkles size={20} />, enabled: true },
  { id: 'hr', label: 'HR & Payroll', desc: 'Team, attendance, leave, payroll', icon: <Users size={20} />, enabled: true },
  { id: 'pos', label: 'Point of Sale', desc: 'Sales, orders, receipts, sessions', icon: <ShoppingCart size={20} />, enabled: false },
  { id: 'finance', label: 'Finance & Accounting', desc: 'Revenue, invoices, collections', icon: <DollarSign size={20} />, enabled: false },
  { id: 'analytics', label: 'Advanced Analytics', desc: 'Custom reports, dashboards, exports', icon: <BarChart2 size={20} />, enabled: true },
];

export default function EnabledServicesPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-8 w-auto mb-8" />
          <h1 className="text-2xl font-bold text-[#111] mb-2">Enabled Services</h1>
          <p className="text-sm text-[#888]">Overview of services activated for your organization.</p>
        </div>

        <div className="space-y-3">
          {SERVICES?.map((s) => (
            <div key={s?.id} className={`flex items-center gap-4 bg-white border rounded-2xl p-5 ${s?.enabled ? 'border-[#eee]' : 'border-[#f5f5f5] opacity-60'}`}>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${s?.enabled ? 'bg-[#111] text-white' : 'bg-[#f5f5f5] text-[#aaa]'}`}>
                {s?.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{s?.label}</div>
                <div className="text-xs text-[#888] mt-0.5">{s?.desc}</div>
              </div>
              <div className="flex-shrink-0">
                {s?.enabled
                  ? <CheckCircle2 size={18} className="text-[#333]" />
                  : <Circle size={18} className="text-[#ccc]" />
                }
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/workspace-hub" className="text-sm text-[#888] hover:text-[#111] transition-colors">
            ← Back to Workspace Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
