'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Plus, Sparkles, Wrench } from 'lucide-react';

const ROOMS = [
  { id: 'r101', number: '101', type: 'Standard', floor: 1, status: 'available', guest: null, hk: 'clean' },
  { id: 'r102', number: '102', type: 'Standard', floor: 1, status: 'occupied', guest: 'Amara Waweru', hk: 'clean' },
  { id: 'r103', number: '103', type: 'Deluxe', floor: 1, status: 'occupied', guest: 'James Kariuki', hk: 'dirty' },
  { id: 'r104', number: '104', type: 'Standard', floor: 1, status: 'maintenance', guest: null, hk: 'clean' },
  { id: 'r201', number: '201', type: 'Suite', floor: 2, status: 'available', guest: null, hk: 'clean' },
  { id: 'r202', number: '202', type: 'Deluxe', floor: 2, status: 'occupied', guest: 'Fatuma Ali', hk: 'clean' },
  { id: 'r203', number: '203', type: 'Standard', floor: 2, status: 'occupied', guest: 'Peter Otieno', hk: 'dirty' },
  { id: 'r204', number: '204', type: 'Deluxe', floor: 2, status: 'occupied', guest: 'Njeri Kamau', hk: 'clean' },
];

const STATUS_STYLES: Record<string, string> = {
  available: 'bg-[#f5f5f5] border-[#eee] text-[#333]',
  occupied: 'bg-[#111] border-[#111] text-white',
  maintenance: 'bg-[#333] border-[#333] text-white',
  dirty: 'bg-[#eee] border-[#eee] text-[#555]',
};

interface Props { params: { assetId: string } }

export default function RoomsPage({ params }: Props) {
  const { assetId } = params;
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? ROOMS : ROOMS.filter(r => r.status === filter);

  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Rooms">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Rooms Board</h1>
            <p className="text-sm text-[#888] mt-0.5">48 rooms · 75% occupied</p>
          </div>
          <Link href={`/portal/asset/${assetId}/rooms/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Room
          </Link>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {['all', 'available', 'occupied', 'maintenance', 'dirty'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors capitalize ${filter === f ? 'bg-[#111] text-white' : 'bg-white border border-[#eee] text-[#555] hover:border-[#ddd]'}`}
            >
              {f === 'all' ? 'All Rooms' : f}
            </button>
          ))}
        </div>

        {/* Room grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {filtered.map((room) => (
            <Link
              key={room.id}
              href={`/portal/asset/${assetId}/rooms/${room.id}`}
              className={`border rounded-2xl p-3 text-center hover:shadow-card-hover transition-all cursor-pointer ${STATUS_STYLES[room.status]}`}
            >
              <div className={`text-lg font-bold font-tabular ${room.status === 'occupied' || room.status === 'maintenance' ? 'text-white' : 'text-[#111]'}`}>{room.number}</div>
              <div className={`text-xs mt-0.5 ${room.status === 'occupied' || room.status === 'maintenance' ? 'text-[#ccc]' : 'text-[#888]'}`}>{room.type}</div>
              {room.hk === 'dirty' && (
                <div className="mt-1.5 flex items-center justify-center">
                  <Sparkles size={10} className={room.status === 'occupied' ? 'text-[#ccc]' : 'text-[#888]'} />
                </div>
              )}
              {room.status === 'maintenance' && (
                <div className="mt-1.5 flex items-center justify-center">
                  <Wrench size={10} className="text-[#ccc]" />
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 flex-wrap">
          {[
            { label: 'Available', color: 'bg-[#f5f5f5] border border-[#eee]' },
            { label: 'Occupied', color: 'bg-[#111]' },
            { label: 'Maintenance', color: 'bg-[#333]' },
            { label: 'Dirty', color: 'bg-[#eee]' },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded ${l.color}`} />
              <span className="text-xs text-[#888]">{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
