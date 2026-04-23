'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Receipt, Download } from 'lucide-react';

const PAYSLIPS = [
  { id: 'ps1', month: 'March 2025', gross: 'KES 95,000', deductions: 'KES 10,000', net: 'KES 85,000', date: 'Mar 28, 2025' },
  { id: 'ps2', month: 'February 2025', gross: 'KES 95,000', deductions: 'KES 10,000', net: 'KES 85,000', date: 'Feb 26, 2025' },
  { id: 'ps3', month: 'January 2025', gross: 'KES 95,000', deductions: 'KES 10,000', net: 'KES 85,000', date: 'Jan 29, 2025' },
  { id: 'ps4', month: 'December 2024', gross: 'KES 100,000', deductions: 'KES 10,500', net: 'KES 89,500', date: 'Dec 27, 2024' },
];

export default function MyPayslipsPage() {
  return (
    <PortalShell scope="me" scopeName="Amara Mwangi" contextSub="Payslips">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">My Payslips</h1>
          <p className="text-sm text-[#888] mt-0.5">View and download your payslips</p>
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          {PAYSLIPS?.map((ps, i) => (
            <div key={ps?.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < PAYSLIPS?.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <Receipt size={16} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{ps?.month}</div>
                <div className="text-xs text-[#888] mt-0.5">Issued: {ps?.date}</div>
              </div>
              <div className="hidden md:block text-right">
                <div className="text-xs text-[#888]">Gross: {ps?.gross}</div>
                <div className="text-xs text-[#aaa]">Deductions: {ps?.deductions}</div>
              </div>
              <div className="text-sm font-bold text-[#111] font-tabular">{ps?.net}</div>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-[#555] bg-[#f5f5f5] px-3 py-2 rounded-xl hover:bg-[#eee] transition-colors">
                <Download size={12} /> PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
