'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Check } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 'n1', title: 'Room 204 needs inspection', body: 'Kilimanjaro Safari Lodge — Housekeeping flagged room 204 for inspection.', time: '5 min ago', read: false },
  { id: 'n2', title: 'New booking: Kariuki, J. — 3 nights', body: 'Nairobi City Hotel — Check-in Apr 25, Check-out Apr 28.', time: '18 min ago', read: false },
  { id: 'n3', title: 'Payroll run due in 2 days', body: 'April payroll run is scheduled for Apr 28. Review and approve.', time: '1 hour ago', read: false },
  { id: 'n4', title: 'Maintenance issue resolved: Boiler #2', body: 'Mombasa Beach Resort — Boiler #2 maintenance completed by Odhiambo.', time: '3 hours ago', read: true },
  { id: 'n5', title: 'Leave request: Fatuma Hassan', body: 'Annual leave request for Apr 24–28. Awaiting your approval.', time: 'Yesterday', read: true },
];

interface Props { params: { companyId: string } }

export default function OrgNotificationsPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Notifications">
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
            <div key={n.id} className={`bg-white border rounded-2xl p-5 transition-all ${n.read ? 'border-[#f5f5f5] opacity-70' : 'border-[#eee]'}`}>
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
