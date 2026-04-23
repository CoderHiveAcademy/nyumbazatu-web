'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

const LEAVE_REQUESTS = [
  { id: 'lr1', name: 'Fatuma Hassan', type: 'Annual Leave', from: 'Apr 24', to: 'Apr 28', days: 5, status: 'pending' },
  { id: 'lr2', name: 'Odhiambo Otieno', type: 'Sick Leave', from: 'Apr 23', to: 'Apr 23', days: 1, status: 'approved' },
  { id: 'lr3', name: 'Njeri Kamau', type: 'Annual Leave', from: 'May 1', to: 'May 5', days: 5, status: 'pending' },
];

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-[#eee] text-[#555]',
  approved: 'bg-[#f5f5f5] text-[#333]',
  rejected: 'bg-[#111] text-white',
};

interface Props { params: { companyId: string } }

export default function OrgLeavePage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Leave">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Leave Management</h1>
            <p className="text-sm text-[#888] mt-0.5">Manage leave requests and policies</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/org/${companyId}/leave/policies`} className="text-sm font-semibold text-[#555] bg-[#f5f5f5] px-4 py-2.5 rounded-xl hover:bg-[#eee] transition-colors">Policies</Link>
            <Link href={`/portal/org/${companyId}/leave/requests`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              <Calendar size={14} /> All Requests
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Pending Requests', value: '3', sub: 'Awaiting approval' },
            { label: 'On Leave Today', value: '2', sub: 'Staff currently on leave' },
            { label: 'Upcoming Leave', value: '5', sub: 'Next 7 days' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f5f5f5] flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#111]">Pending Requests</h2>
            <Link href={`/portal/org/${companyId}/leave/requests`} className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors flex items-center gap-1">
              View all <ArrowRight size={11} />
            </Link>
          </div>
          {LEAVE_REQUESTS.map((r, i) => (
            <div key={r.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < LEAVE_REQUESTS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {r.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{r.name}</div>
                <div className="text-xs text-[#888] mt-0.5">{r.type} · {r.from} – {r.to} · {r.days} days</div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[r.status]}`}>{r.status}</span>
              {r.status === 'pending' && (
                <div className="flex items-center gap-1.5">
                  <button className="text-xs font-semibold bg-[#111] text-white px-3 py-1.5 rounded-lg hover:bg-[#333] transition-colors">Approve</button>
                  <button className="text-xs font-semibold bg-[#f5f5f5] text-[#555] px-3 py-1.5 rounded-lg hover:bg-[#eee] transition-colors">Decline</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
