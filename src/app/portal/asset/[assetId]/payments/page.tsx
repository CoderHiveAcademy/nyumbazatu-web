'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { CreditCard, ArrowRight, DollarSign, AlertTriangle, CheckCircle2 } from 'lucide-react';

const PAYMENTS = [
  { id: 'p1', guest: 'Amara Waweru', room: '204', amount: 'KES 45,000', type: 'Full Payment', status: 'paid', date: 'Apr 23' },
  { id: 'p2', guest: 'James Kariuki', room: '108', amount: 'KES 14,000', type: 'Deposit', status: 'paid', date: 'Apr 23' },
  { id: 'p3', guest: 'Fatuma Ali', room: '312', amount: 'KES 37,500', type: 'Deposit', status: 'pending', date: 'Apr 24' },
  { id: 'p4', guest: 'Njeri Kamau', room: '210', amount: 'KES 5,000', type: 'Balance', status: 'outstanding', date: 'Apr 23' },
];

const STATUS_STYLES: Record<string, string> = {
  paid: 'bg-[#f5f5f5] text-[#333]',
  pending: 'bg-[#eee] text-[#555]',
  outstanding: 'bg-[#111] text-white',
  failed: 'bg-[#333] text-white',
};

interface Props { params: { assetId: string } }

export default function PaymentsPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Payments">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Payments</h1>
            <p className="text-sm text-[#888] mt-0.5">Collections, deposits, and outstanding balances</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Today's Collections", value: 'KES 84K', icon: <DollarSign size={16} /> },
            { label: 'Outstanding', value: 'KES 5K', icon: <AlertTriangle size={16} /> },
            { label: 'Deposits Held', value: 'KES 51.5K', icon: <CreditCard size={16} /> },
            { label: 'Paid Today', value: '2', icon: <CheckCircle2 size={16} /> },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#888] mb-2">{s.icon}<span className="text-xs font-medium">{s.label}</span></div>
              <div className="text-xl font-bold text-[#111] font-tabular">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            { label: 'Collections', href: `/portal/asset/${assetId}/payments/collections`, desc: 'All collected payments' },
            { label: 'Receipts', href: `/portal/asset/${assetId}/payments/receipts`, desc: 'Payment receipts and invoices' },
            { label: 'Outstanding', href: `/portal/asset/${assetId}/payments/outstanding`, desc: 'Unpaid and overdue balances' },
          ].map((item) => (
            <Link key={item.label} href={item.href} className="flex items-center gap-4 bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all group">
              <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <CreditCard size={18} className="text-[#555]" />
              </div>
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
            <h2 className="text-sm font-bold text-[#111]">Recent Transactions</h2>
          </div>
          {PAYMENTS.map((p, i) => (
            <div key={p.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < PAYMENTS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {p.guest.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{p.guest}</div>
                <div className="text-xs text-[#888] mt-0.5">Room {p.room} · {p.type} · {p.date}</div>
              </div>
              <div className="text-sm font-bold text-[#111] font-tabular">{p.amount}</div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[p.status]}`}>{p.status}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
