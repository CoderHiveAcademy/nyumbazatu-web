'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Activity, ArrowRight, ShoppingCart } from 'lucide-react';

const UNIT_STATS = [
  { id: 'us1', label: 'Staff On Shift', value: '6', sub: '2 on break' },
  { id: 'us2', label: 'Tasks Today', value: '12', sub: '8 completed' },
  { id: 'us3', label: 'Active Orders', value: '4', sub: 'POS enabled' },
  { id: 'us4', label: 'Revenue Today', value: 'KES 28K', sub: '+15% vs yesterday' },
];

const ACTIVITY = [
  { id: 'a1', text: 'Order #45 completed — Table 7', time: '3 min ago' },
  { id: 'a2', text: 'Kariuki checked in for shift', time: '1 hour ago' },
  { id: 'a3', text: 'Inventory alert: Tusker Beer low', time: '2 hours ago' },
];

interface Props { params: { unitId: string } }

export default function UnitDashboardPage({ params }: Props) {
  const { unitId } = params;
  return (
    <PortalShell scope="unit" scopeId={unitId} scopeName="Savanna Restaurant" contextSub="Unit Dashboard">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Unit Dashboard</h1>
            <p className="text-sm text-[#888] mt-0.5">Savanna Restaurant · Kilimanjaro Safari Lodge</p>
          </div>
          <Link href={`/portal/unit/${unitId}/pos`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <ShoppingCart size={14} /> Open POS
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {UNIT_STATS.map((s) => (
            <div key={s.id} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick actions */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <h2 className="text-sm font-bold text-[#111] mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: 'View Staff', href: `/portal/unit/${unitId}/staff` },
                { label: 'Today\'s Shifts', href: `/portal/unit/${unitId}/shifts` },
                { label: 'Attendance', href: `/portal/unit/${unitId}/attendance` },
                { label: 'POS Dashboard', href: `/portal/unit/${unitId}/pos` },
                { label: 'Unit Reports', href: `/portal/unit/${unitId}/reports` },
              ].map((item) => (
                <Link key={item.label} href={item.href} className="flex items-center justify-between px-4 py-3 bg-[#fafafa] rounded-xl border border-[#f5f5f5] hover:border-[#eee] hover:bg-[#f5f5f5] transition-all text-sm font-medium text-[#333]">
                  {item.label}
                  <ArrowRight size={13} className="text-[#ccc]" />
                </Link>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={14} className="text-[#888]" />
              <h2 className="text-sm font-bold text-[#111]">Unit Activity</h2>
            </div>
            <div className="space-y-3">
              {ACTIVITY.map((a) => (
                <div key={a.id} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#333] flex-shrink-0 mt-1.5" />
                  <div>
                    <div className="text-xs text-[#333] font-medium leading-snug">{a.text}</div>
                    <div className="text-xs text-[#aaa] mt-0.5">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
