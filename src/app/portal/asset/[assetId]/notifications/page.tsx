'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Check } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 'n1', title: 'Room 204 needs inspection', body: 'Housekeeping flagged room 204 for inspection before check-in.', time: '5 min ago', read: false },
  { id: 'n2', title: 'New booking confirmed: Kariuki, J.', body: 'Booking #BK-2025-0412 confirmed. Check-in Apr 25.', time: '18 min ago', read: false },
  { id: 'n3', title: 'Maintenance issue: AC Room 312', body: 'AC not cooling in room 312. Assigned to Odhiambo.', time: '2 hours ago', read: true },
];

interface Props { params: { assetId: string } }

export default function AssetNotificationsPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Notifications">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Notifications</h1>
            <p className="text-sm text-[#888] mt-0.5">{NOTIFICATIONS.filter(n => !n.read).length} unread</p>
          </div>
          <button className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1.5">
            <Check size={13} /> Mark all read
          </button>
        </div>

        <div className="space-y-2">
          {NOTIFICATIONS.map((n) => (
            <div key={n.id} className={`bg-white border rounded-2xl p-5 ${n.read ? 'border-[#f5f5f5] opacity-70' : 'border-[#eee]'}`}>
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${n.read ? 'bg-[#ddd]' : 'bg-[#111]'}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111]">{n.title}</div>
                  <div className="text-xs text-[#888] mt-1 leading-relaxed">{n.body}</div>
                  <div className="text-xs text-[#aaa] mt-2">{n.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
