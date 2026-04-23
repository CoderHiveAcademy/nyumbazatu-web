'use client';

import React from 'react';
import { Hotel, ArrowRight, AlertTriangle, CheckCircle2, Clock, Users, BedDouble } from 'lucide-react';
import { toast } from 'sonner';

const ASSETS = [
  {
    id: 'asset-001',
    name: 'Kilimanjaro Safari Lodge',
    city: 'Arusha, Tanzania',
    type: 'Lodge',
    rooms: 48,
    occupied: 36,
    arrivals: 8,
    departures: 5,
    staff: 22,
    alerts: 3,
    status: 'operational',
    occupancyPct: 75,
  },
  {
    id: 'asset-002',
    name: 'Nairobi City Hotel',
    city: 'Nairobi, Kenya',
    type: 'Hotel',
    rooms: 120,
    occupied: 97,
    arrivals: 14,
    departures: 11,
    staff: 58,
    alerts: 1,
    status: 'operational',
    occupancyPct: 81,
  },
  {
    id: 'asset-003',
    name: 'Mombasa Beach Resort',
    city: 'Mombasa, Kenya',
    type: 'Resort',
    rooms: 64,
    occupied: 29,
    arrivals: 4,
    departures: 7,
    staff: 31,
    alerts: 0,
    status: 'operational',
    occupancyPct: 45,
  },
];

function OccupancyBar({ pct }: { pct: number }) {
  const color = pct >= 80 ? 'bg-[#111]' : pct >= 60 ? 'bg-[#555]' : 'bg-[#aaa]';
  return (
    <div className="w-full h-1.5 bg-[#eee] rounded-full overflow-hidden">
      <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function AssetWorkspaceGrid() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Hotel size={15} className="text-[#888]" />
          <span className="text-sm font-bold text-[#333]">Asset Workspaces</span>
          <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-2 py-0.5 rounded-full">{ASSETS.length}</span>
        </div>
        <button
          onClick={() => toast.success('Opening Assets list...')}
          className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors flex items-center gap-1"
        >
          Manage assets
          <ArrowRight size={12} />
        </button>
      </div>

      <div className="space-y-3">
        {ASSETS.map((asset) => (
          <div
            key={asset.id}
            className="bg-white border border-[#eee] rounded-2xl overflow-hidden hover:border-[#ddd] hover:shadow-card-hover transition-all duration-200"
          >
            <div className="p-5">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                    <Hotel size={18} className="text-[#555]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111]">{asset.name}</div>
                    <div className="text-xs text-[#888] mt-0.5">{asset.city} · {asset.type}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {asset.alerts > 0 ? (
                    <div className="flex items-center gap-1 bg-[#111] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                      <AlertTriangle size={11} />
                      {asset.alerts} alert{asset.alerts > 1 ? 's' : ''}
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 bg-[#f5f5f5] text-[#888] text-xs font-semibold px-2.5 py-1 rounded-full">
                      <CheckCircle2 size={11} />
                      Clear
                    </div>
                  )}
                  <button
                    onClick={() => toast.success(`Opening ${asset.name} workspace...`)}
                    className="bg-[#111] text-white text-xs font-semibold px-3.5 py-2 rounded-xl hover:bg-[#333] active:scale-[0.99] transition-all flex items-center gap-1.5"
                  >
                    Open
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>

              {/* Occupancy */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-[#888] font-medium">Occupancy</span>
                  <span className="text-xs font-bold text-[#111] font-tabular">{asset.occupancyPct}% · {asset.occupied}/{asset.rooms} rooms</span>
                </div>
                <OccupancyBar pct={asset.occupancyPct} />
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-3">
                {[
                  { id: `arrivals-${asset.id}`, icon: <Clock size={13} />, label: 'Arrivals', value: asset.arrivals, suffix: 'today' },
                  { id: `departures-${asset.id}`, icon: <ArrowRight size={13} />, label: 'Departures', value: asset.departures, suffix: 'today' },
                  { id: `rooms-${asset.id}`, icon: <BedDouble size={13} />, label: 'Rooms', value: asset.rooms, suffix: 'total' },
                  { id: `staff-${asset.id}`, icon: <Users size={13} />, label: 'Staff', value: asset.staff, suffix: 'active' },
                ].map((stat) => (
                  <div key={stat.id} className="bg-[#fafafa] rounded-xl p-2.5 text-center">
                    <div className="flex items-center justify-center text-[#888] mb-1">{stat.icon}</div>
                    <div className="text-base font-bold text-[#111] font-tabular">{stat.value}</div>
                    <div className="text-xs text-[#aaa] leading-tight">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions footer */}
            <div className="border-t border-[#f5f5f5] px-5 py-3 flex items-center gap-3 bg-[#fafafa]">
              <span className="text-xs text-[#aaa] font-medium">Quick:</span>
              {[
                { label: 'Front Desk', path: 'front-desk' },
                { label: 'Bookings', path: 'bookings' },
                { label: 'Housekeeping', path: 'housekeeping' },
                { label: 'Reports', path: 'reports' },
              ].map((action) => (
                <a
                  key={`asset-action-${asset.id}-${action.label}`}
                  href={`/portal/asset/${asset.id}/${action.path}`}
                  className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors"
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Add asset CTA */}
      <button
        onClick={() => toast.success('Opening Add Asset wizard...')}
        className="mt-3 w-full border-2 border-dashed border-[#eee] rounded-2xl py-4 text-sm font-semibold text-[#aaa] hover:border-[#ddd] hover:text-[#555] transition-all flex items-center justify-center gap-2"
      >
        <Hotel size={16} />
        Add another property
      </button>
    </div>
  );
}