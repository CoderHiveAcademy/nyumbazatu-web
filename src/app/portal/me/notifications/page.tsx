'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Check } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 'n1', title: 'Leave request approved', body: 'Your annual leave request for Apr 24–28 has been approved.', time: '1 hour ago', read: false },
  { id: 'n2', title: 'March payslip available', body: 'Your March 2025 payslip is ready. Net pay: KES 85,000.', time: 'Yesterday', read: false },
  { id: 'n3', title: 'Shift reminder', body: 'You are scheduled for the morning shift tomorrow at 07:00.', time: '2 days ago', read: true },
];

export default function MyNotificationsPage() {
  return (
    <PortalShell scope="me" scopeName="Amara Mwangi" contextSub="Notifications">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">My Notifications</h1>
            <p className="text-sm text-[#888] mt-0.5">{NOTIFICATIONS?.filter(n => !n?.read)?.length} unread</p>
          </div>
          <button className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1.5">
            <Check size={13} /> Mark all read
          </button>
        </div>

        <div className="space-y-2">
          {NOTIFICATIONS?.map((n) => (
            <div key={n?.id} className={`bg-white border rounded-2xl p-5 ${n?.read ? 'border-[#f5f5f5] opacity-70' : 'border-[#eee]'}`}>
              <div className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${n?.read ? 'bg-[#ddd]' : 'bg-[#111]'}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111]">{n?.title}</div>
                  <div className="text-xs text-[#888] mt-1 leading-relaxed">{n?.body}</div>
                  <div className="text-xs text-[#aaa] mt-2">{n?.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
