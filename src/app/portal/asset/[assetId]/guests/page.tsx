'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Search, Plus, ArrowRight, Star } from 'lucide-react';

const GUESTS = [
  { id: 'g1', name: 'Amara Waweru', email: 'amara.w@gmail.com', room: '204', checkIn: 'Apr 23', checkOut: 'Apr 26', status: 'in-house', stays: 5 },
  { id: 'g2', name: 'James Kariuki', email: 'james.k@outlook.com', room: '108', checkIn: 'Apr 23', checkOut: 'Apr 25', status: 'in-house', stays: 2 },
  { id: 'g3', name: 'Fatuma Ali', email: 'fatuma.ali@gmail.com', room: '312', checkIn: 'Apr 26', checkOut: 'May 1', status: 'arriving', stays: 8 },
  { id: 'g4', name: 'Peter Otieno', email: 'peter.o@company.co.ke', room: '105', checkIn: 'Apr 20', checkOut: 'Apr 23', status: 'departed', stays: 1 },
];

const STATUS_STYLES: Record<string, string> = {
  'in-house': 'bg-[#111] text-white',
  arriving: 'bg-[#f5f5f5] text-[#333]',
  departed: 'bg-[#eee] text-[#888]',
};

interface Props { params: { assetId: string } }

export default function GuestsPage({ params }: Props) {
  const { assetId } = params;
  const [search, setSearch] = useState('');

  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Guests">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Guests Registry</h1>
            <p className="text-sm text-[#888] mt-0.5">{GUESTS.filter(g => g.status === 'in-house').length} in-house · {GUESTS.filter(g => g.status === 'arriving').length} arriving</p>
          </div>
          <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Guest
          </button>
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search guests..." className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#eee] rounded-xl text-sm text-[#333] placeholder-[#aaa] focus:outline-none focus:border-[#333] transition-colors" />
        </div>

        <div className="space-y-3">
          {GUESTS.filter(g => g.name.toLowerCase().includes(search.toLowerCase())).map((g) => (
            <div key={g.id} className="bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#111] flex items-center justify-center text-white font-bold flex-shrink-0">
                  {g.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#111]">{g.name}</span>
                    {g.stays >= 5 && <Star size={12} className="text-[#555] fill-[#555]" />}
                  </div>
                  <div className="text-xs text-[#888] mt-0.5">{g.email}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs text-[#888]">Room {g.room}</div>
                  <div className="text-xs text-[#aaa] mt-0.5">{g.checkIn} – {g.checkOut}</div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_STYLES[g.status]}`}>{g.status.replace('-', ' ')}</span>
                <Link href={`/portal/asset/${assetId}/guests/${g.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1 flex-shrink-0">
                  View <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
