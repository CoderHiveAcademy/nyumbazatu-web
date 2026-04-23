'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Users, Clock, ArrowRight, BedDouble } from 'lucide-react';

const ARRIVALS = [
  { id: 'arr1', guest: 'Amara Waweru', room: '204', checkIn: '14:00', nights: 3, status: 'pending' },
  { id: 'arr2', guest: 'James Kariuki', room: '108', checkIn: '15:30', nights: 2, status: 'checked-in' },
  { id: 'arr3', guest: 'Fatuma Ali', room: '312', checkIn: '16:00', nights: 5, status: 'pending' },
];

const DEPARTURES = [
  { id: 'dep1', guest: 'Peter Otieno', room: '105', checkOut: '11:00', balance: 'KES 0', status: 'checked-out' },
  { id: 'dep2', guest: 'Njeri Kamau', room: '210', checkOut: '12:00', balance: 'KES 5,000', status: 'pending' },
];

interface Props { params: { assetId: string } }

export default function FrontDeskPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Front Desk">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Front Desk</h1>
            <p className="text-sm text-[#888] mt-0.5">Today · April 23, 2025 · Morning Shift</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/asset/${assetId}/bookings/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              New Booking
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Arrivals', value: '8', sub: '3 checked in', icon: <Clock size={16} /> },
            { label: 'Departures', value: '5', sub: '2 checked out', icon: <ArrowRight size={16} /> },
            { label: 'In-House', value: '36', sub: 'Active guests', icon: <Users size={16} /> },
            { label: 'Available', value: '8', sub: 'Ready rooms', icon: <BedDouble size={16} /> },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#888] mb-2">{s.icon}<span className="text-xs font-medium">{s.label}</span></div>
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Arrivals */}
          <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#f5f5f5] flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#111]">Today's Arrivals</h2>
              <Link href={`/portal/asset/${assetId}/front-desk/arrivals`} className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors">View all</Link>
            </div>
            {ARRIVALS.map((a, i) => (
              <div key={a.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < ARRIVALS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {a.guest.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[#111]">{a.guest}</div>
                  <div className="text-xs text-[#888]">Room {a.room} · {a.checkIn} · {a.nights} nights</div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${a.status === 'checked-in' ? 'bg-[#f5f5f5] text-[#333]' : 'bg-[#eee] text-[#555]'}`}>
                  {a.status === 'checked-in' ? 'Checked In' : 'Pending'}
                </span>
              </div>
            ))}
          </div>

          {/* Departures */}
          <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#f5f5f5] flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#111]">Today's Departures</h2>
              <Link href={`/portal/asset/${assetId}/front-desk/departures`} className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors">View all</Link>
            </div>
            {DEPARTURES.map((d, i) => (
              <div key={d.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < DEPARTURES.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {d.guest.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-[#111]">{d.guest}</div>
                  <div className="text-xs text-[#888]">Room {d.room} · {d.checkOut} · Balance: {d.balance}</div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${d.status === 'checked-out' ? 'bg-[#f5f5f5] text-[#333]' : 'bg-[#eee] text-[#555]'}`}>
                  {d.status === 'checked-out' ? 'Checked Out' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
