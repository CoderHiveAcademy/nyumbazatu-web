'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Calendar, Plus } from 'lucide-react';

const LEAVE_BALANCE = [
  { type: 'Annual Leave', total: 21, used: 9, remaining: 12 },
  { type: 'Sick Leave', total: 10, used: 1, remaining: 9 },
  { type: 'Compassionate', total: 3, used: 0, remaining: 3 },
];

const MY_REQUESTS = [
  { id: 'lr1', type: 'Annual Leave', from: 'Apr 24', to: 'Apr 28', days: 5, status: 'approved' },
  { id: 'lr2', type: 'Sick Leave', from: 'Mar 10', to: 'Mar 10', days: 1, status: 'approved' },
];

const STATUS_STYLES: Record<string, string> = {
  approved: 'bg-[#f5f5f5] text-[#333]',
  pending: 'bg-[#eee] text-[#555]',
  rejected: 'bg-[#111] text-white',
};

export default function MyLeavePage() {
  return (
    <PortalShell scope="me" scopeName="Amara Mwangi" contextSub="My Leave">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">My Leave</h1>
            <p className="text-sm text-[#888] mt-0.5">Leave balance and request history</p>
          </div>
          <Link href="/portal/me/leave/request" className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Request Leave
          </Link>
        </div>

        {/* Balance cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEAVE_BALANCE.map((lb) => (
            <div key={lb.type} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-sm font-bold text-[#111] mb-3">{lb.type}</div>
              <div className="text-3xl font-bold text-[#111] font-tabular">{lb.remaining}</div>
              <div className="text-xs text-[#888] mt-1">days remaining</div>
              <div className="mt-3 w-full h-1.5 bg-[#eee] rounded-full overflow-hidden">
                <div className="h-full bg-[#111] rounded-full" style={{ width: `${(lb.used / lb.total) * 100}%` }} />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-xs text-[#aaa]">Used: {lb.used}</span>
                <span className="text-xs text-[#aaa]">Total: {lb.total}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Request history */}
        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f5f5f5]">
            <h2 className="text-sm font-bold text-[#111]">My Requests</h2>
          </div>
          {MY_REQUESTS.map((r, i) => (
            <div key={r.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < MY_REQUESTS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <Calendar size={15} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{r.type}</div>
                <div className="text-xs text-[#888] mt-0.5">{r.from} – {r.to} · {r.days} days</div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[r.status]}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
