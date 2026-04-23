'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { BedDouble, DollarSign, Clock, ArrowRight, Activity } from 'lucide-react';

const KPI_DATA = [
  { id: 'k1', label: 'Occupancy', value: '75%', sub: '36/48 rooms', icon: <BedDouble size={18} /> },
  { id: 'k2', label: 'Arrivals Today', value: '8', sub: '3 checked in', icon: <Clock size={18} /> },
  { id: 'k3', label: 'Departures', value: '5', sub: '2 checked out', icon: <ArrowRight size={18} /> },
  { id: 'k4', label: "Today\'s Revenue", value: 'KES 84K', sub: '+12% vs yesterday', icon: <DollarSign size={18} /> },
];

const ROOM_STATUS = [
  { id: 'rs1', label: 'Occupied', count: 36, color: 'bg-[#111]' },
  { id: 'rs2', label: 'Available', count: 8, color: 'bg-[#f5f5f5] border border-[#eee]' },
  { id: 'rs3', label: 'Dirty', count: 3, color: 'bg-[#eee]' },
  { id: 'rs4', label: 'Maintenance', count: 1, color: 'bg-[#333]' },
];

const ACTIVITY = [
  { id: 'a1', text: 'Room 204 checked in — Amara Waweru', time: '5 min ago' },
  { id: 'a2', text: 'Room 108 marked clean — Wanjiku', time: '12 min ago' },
  { id: 'a3', text: 'Booking #BK-0412 confirmed — 3 nights', time: '25 min ago' },
  { id: 'a4', text: 'Maintenance issue: Room 312 AC', time: '1 hour ago' },
];

interface Props { params: { assetId: string } }

export default function AssetDashboardPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Asset Dashboard">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Asset Dashboard</h1>
            <p className="text-sm text-[#888] mt-0.5">Kilimanjaro Safari Lodge · Arusha, Tanzania</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/asset/${assetId}/front-desk`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              Front Desk
            </Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_DATA.map((k) => (
            <div key={k.id} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555] mb-3">{k.icon}</div>
              <div className="text-2xl font-bold text-[#111] font-tabular">{k.value}</div>
              <div className="text-xs text-[#888] mt-1">{k.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Room status */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <h2 className="text-sm font-bold text-[#111] mb-4">Room Status</h2>
            <div className="grid grid-cols-2 gap-3">
              {ROOM_STATUS.map((s) => (
                <div key={s.id} className={`rounded-xl p-4 text-center ${s.color}`}>
                  <div className={`text-2xl font-bold font-tabular ${s.label === 'Available' || s.label === 'Dirty' ? 'text-[#111]' : 'text-white'}`}>{s.count}</div>
                  <div className={`text-xs mt-1 ${s.label === 'Available' || s.label === 'Dirty' ? 'text-[#888]' : 'text-[#ccc]'}`}>{s.label}</div>
                </div>
              ))}
            </div>
            <Link href={`/portal/asset/${assetId}/rooms`} className="mt-4 flex items-center justify-center text-xs font-semibold text-[#555] hover:text-[#111] transition-colors gap-1">
              View room board <ArrowRight size={11} />
            </Link>
          </div>

          {/* Quick actions */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <h2 className="text-sm font-bold text-[#111] mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: 'New Booking', href: `/portal/asset/${assetId}/bookings/new` },
                { label: 'Check In Guest', href: `/portal/asset/${assetId}/front-desk` },
                { label: 'Housekeeping Queue', href: `/portal/asset/${assetId}/housekeeping/queue` },
                { label: 'Report Maintenance', href: `/portal/asset/${assetId}/maintenance/issues/new` },
                { label: 'View Payments', href: `/portal/asset/${assetId}/payments` },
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
              <h2 className="text-sm font-bold text-[#111]">Live Activity</h2>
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
