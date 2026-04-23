'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { CreditCard, FileText, ArrowRight, AlertCircle } from 'lucide-react';

const BILLING_STATS = [
  { id: 'b1', label: 'Current Plan', value: 'Pro', sub: 'Billed annually' },
  { id: 'b2', label: 'Monthly Cost', value: 'USD 299', sub: 'Next billing Apr 1' },
  { id: 'b3', label: 'Active Services', value: '3', sub: 'Hospitality, HR, Analytics' },
  { id: 'b4', label: 'Invoices', value: '12', sub: 'All paid' },
];

const INVOICES = [
  { id: 'inv1', number: 'INV-2025-003', date: 'Mar 1, 2025', amount: 'USD 299', status: 'paid' },
  { id: 'inv2', number: 'INV-2025-002', date: 'Feb 1, 2025', amount: 'USD 299', status: 'paid' },
  { id: 'inv3', number: 'INV-2025-001', date: 'Jan 1, 2025', amount: 'USD 299', status: 'paid' },
];

interface Props { params: { companyId: string } }

export default function OrgBillingPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Billing">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Billing</h1>
            <p className="text-sm text-[#888] mt-0.5">Manage your subscription and invoices</p>
          </div>
          <Link href={`/portal/org/${companyId}/billing/subscription`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            Manage Plan
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {BILLING_STATS.map((s) => (
            <div key={s.id} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            { label: 'Invoices', href: `/portal/org/${companyId}/billing/invoices`, icon: <FileText size={18} />, desc: 'View and download invoices' },
            { label: 'Payment Methods', href: `/portal/org/${companyId}/billing/payment-methods`, icon: <CreditCard size={18} />, desc: 'Manage cards and bank accounts' },
            { label: 'Usage & Limits', href: `/portal/org/${companyId}/billing/usage`, icon: <AlertCircle size={18} />, desc: 'Monitor usage against plan limits' },
          ].map((item) => (
            <Link key={item.label} href={item.href} className="flex items-center gap-4 bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all group">
              <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555] flex-shrink-0">{item.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{item.label}</div>
                <div className="text-xs text-[#888] mt-0.5">{item.desc}</div>
              </div>
              <ArrowRight size={14} className="text-[#ccc] group-hover:text-[#111] transition-colors" />
            </Link>
          ))}
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f5f5f5]">
            <h2 className="text-sm font-bold text-[#111]">Recent Invoices</h2>
          </div>
          {INVOICES.map((inv, i) => (
            <div key={inv.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < INVOICES.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <FileText size={15} className="text-[#888] flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{inv.number}</div>
                <div className="text-xs text-[#888]">{inv.date}</div>
              </div>
              <div className="text-sm font-bold text-[#111] font-tabular">{inv.amount}</div>
              <span className="text-xs font-semibold bg-[#f5f5f5] text-[#555] px-2.5 py-1 rounded-full">{inv.status}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
