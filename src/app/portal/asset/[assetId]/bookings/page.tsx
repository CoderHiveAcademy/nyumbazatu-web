'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Plus, Search, Calendar, List } from 'lucide-react';

const BOOKINGS = [
  { id: 'bk1', ref: 'BK-2025-0412', guest: 'Amara Waweru', room: '204', checkIn: 'Apr 25', checkOut: 'Apr 28', nights: 3, amount: 'KES 45,000', status: 'confirmed' },
  { id: 'bk2', ref: 'BK-2025-0411', guest: 'James Kariuki', room: '108', checkIn: 'Apr 23', checkOut: 'Apr 25', nights: 2, amount: 'KES 28,000', status: 'checked-in' },
  { id: 'bk3', ref: 'BK-2025-0410', guest: 'Fatuma Ali', room: '312', checkIn: 'Apr 26', checkOut: 'May 1', nights: 5, amount: 'KES 75,000', status: 'confirmed' },
  { id: 'bk4', ref: 'BK-2025-0409', guest: 'Peter Otieno', room: '105', checkIn: 'Apr 20', checkOut: 'Apr 23', nights: 3, amount: 'KES 42,000', status: 'checked-out' },
];

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'bg-[#f5f5f5] text-[#333]',
  'checked-in': 'bg-[#111] text-white',
  'checked-out': 'bg-[#eee] text-[#888]',
  cancelled: 'bg-[#333] text-white',
};

interface Props { params: { assetId: string } }

export default function BookingsPage({ params }: Props) {
  const { assetId } = params;
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'list' | 'calendar'>('list');

  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Bookings">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Bookings</h1>
            <p className="text-sm text-[#888] mt-0.5">{BOOKINGS.length} bookings this period</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#f5f5f5] rounded-xl p-1">
              <button onClick={() => setView('list')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${view === 'list' ? 'bg-white text-[#111] shadow-card' : 'text-[#888]'}`}>
                <List size={13} /> List
              </button>
              <button onClick={() => setView('calendar')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${view === 'calendar' ? 'bg-white text-[#111] shadow-card' : 'text-[#888]'}`}>
                <Calendar size={13} /> Calendar
              </button>
            </div>
            <Link href={`/portal/asset/${assetId}/bookings/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              <Plus size={15} /> New Booking
            </Link>
          </div>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Bookings', value: '24', sub: 'This month' },
            { label: 'Arrivals Today', value: '8', sub: '3 checked in' },
            { label: 'Departures Today', value: '5', sub: '2 checked out' },
            { label: 'Revenue', value: 'KES 840K', sub: 'This month' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-4">
              <div className="text-xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search bookings..." className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#eee] rounded-xl text-sm text-[#333] placeholder-[#aaa] focus:outline-none focus:border-[#333] transition-colors" />
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f5f5f5]">
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Booking</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Stay</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Amount</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {BOOKINGS.filter(b => b.guest.toLowerCase().includes(search.toLowerCase()) || b.ref.toLowerCase().includes(search.toLowerCase())).map((b, i) => (
                <tr key={b.id} className={`hover:bg-[#fafafa] transition-colors ${i < BOOKINGS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                  <td className="px-5 py-4">
                    <div className="text-sm font-bold text-[#111]">{b.guest}</div>
                    <div className="text-xs text-[#888]">{b.ref} · Room {b.room}</div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <div className="text-sm text-[#333]">{b.checkIn} – {b.checkOut}</div>
                    <div className="text-xs text-[#888]">{b.nights} nights</div>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm font-bold text-[#111] font-tabular">{b.amount}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[b.status]}`}>{b.status.replace('-', ' ')}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link href={`/portal/asset/${assetId}/bookings/${b.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PortalShell>
  );
}
