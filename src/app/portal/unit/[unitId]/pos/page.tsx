'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { ShoppingCart, DollarSign, Package, Receipt, ArrowRight } from 'lucide-react';

const POS_STATS = [
  { id: 'ps1', label: "Today\'s Sales", value: 'KES 28K', sub: '42 orders' },
  { id: 'ps2', label: 'Active Orders', value: '4', sub: 'In progress' },
  { id: 'ps3', label: 'Avg Order Value', value: 'KES 667', sub: 'Today' },
  { id: 'ps4', label: 'Session', value: 'Open', sub: 'Since 07:00' },
];

const RECENT_ORDERS = [
  { id: 'o1', ref: 'ORD-045', items: 3, amount: 'KES 2,400', status: 'completed', time: '3 min ago' },
  { id: 'o2', ref: 'ORD-044', items: 5, amount: 'KES 4,100', status: 'completed', time: '12 min ago' },
  { id: 'o3', ref: 'ORD-043', items: 2, amount: 'KES 1,800', status: 'in-progress', time: '18 min ago' },
];

interface Props { params: { unitId: string } }

export default function POSDashboardPage({ params }: Props) {
  const { unitId } = params;
  return (
    <PortalShell scope="unit" scopeId={unitId} scopeName="Savanna Restaurant" contextSub="POS">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Point of Sale</h1>
            <p className="text-sm text-[#888] mt-0.5">Savanna Restaurant · Session open</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/unit/${unitId}/pos/sessions`} className="text-sm font-semibold text-[#555] bg-[#f5f5f5] px-4 py-2.5 rounded-xl hover:bg-[#eee] transition-colors">Sessions</Link>
            <Link href={`/portal/unit/${unitId}/pos/orders`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              <ShoppingCart size={14} /> New Order
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {POS_STATS.map((s) => (
            <div key={s.id} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            { label: 'Sales', href: `/portal/unit/${unitId}/pos/sales`, icon: <DollarSign size={18} />, desc: 'Sales summary and breakdown' },
            { label: 'Products', href: `/portal/unit/${unitId}/pos/products`, icon: <Package size={18} />, desc: 'Menu items and pricing' },
            { label: 'Receipts', href: `/portal/unit/${unitId}/pos/receipts`, icon: <Receipt size={18} />, desc: 'Transaction receipts' },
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
            <h2 className="text-sm font-bold text-[#111]">Recent Orders</h2>
          </div>
          {RECENT_ORDERS.map((o, i) => (
            <div key={o.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < RECENT_ORDERS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{o.ref}</div>
                <div className="text-xs text-[#888] mt-0.5">{o.items} items · {o.time}</div>
              </div>
              <div className="text-sm font-bold text-[#111] font-tabular">{o.amount}</div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${o.status === 'completed' ? 'bg-[#f5f5f5] text-[#333]' : 'bg-[#333] text-white'}`}>{o.status.replace('-', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
