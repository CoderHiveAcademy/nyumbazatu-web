'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { CalendarDays, Plus, ArrowRight } from 'lucide-react';

const EVENTS = [
  { id: 'ev1', name: 'Mwangi Wedding Reception', venue: 'Grand Ballroom', date: 'Apr 26, 2025', guests: 200, status: 'confirmed', amount: 'KES 450,000' },
  { id: 'ev2', name: 'Safari Corp Annual Dinner', venue: 'Terrace', date: 'May 3, 2025', guests: 80, status: 'confirmed', amount: 'KES 180,000' },
  { id: 'ev3', name: 'Nairobi Tech Summit', venue: 'Conference Hall A', date: 'May 10, 2025', guests: 150, status: 'tentative', amount: 'KES 320,000' },
];

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'bg-[#111] text-white',
  tentative: 'bg-[#eee] text-[#555]',
  cancelled: 'bg-[#f5f5f5] text-[#888]',
};

interface Props { params: { assetId: string } }

export default function EventsPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Events">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Events</h1>
            <p className="text-sm text-[#888] mt-0.5">{EVENTS.length} upcoming events</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/asset/${assetId}/events/spaces`} className="text-sm font-semibold text-[#555] bg-[#f5f5f5] px-4 py-2.5 rounded-xl hover:bg-[#eee] transition-colors">Spaces</Link>
            <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              <Plus size={15} /> New Event
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Upcoming Events', value: '3', sub: 'Next 30 days' },
            { label: 'Event Revenue', value: 'KES 950K', sub: 'This month' },
            { label: 'Venues Available', value: '4', sub: 'Ready for booking' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {EVENTS.map((ev) => (
            <div key={ev.id} className="bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                  <CalendarDays size={18} className="text-[#555]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111]">{ev.name}</div>
                  <div className="text-xs text-[#888] mt-0.5">{ev.venue} · {ev.date} · {ev.guests} guests</div>
                </div>
                <div className="text-sm font-bold text-[#111] font-tabular flex-shrink-0">{ev.amount}</div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_STYLES[ev.status]}`}>{ev.status}</span>
                <Link href={`/portal/asset/${assetId}/events/bookings/${ev.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1 flex-shrink-0">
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
