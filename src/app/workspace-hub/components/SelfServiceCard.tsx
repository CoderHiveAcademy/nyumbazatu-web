'use client';

import React from 'react';
import {
  User, Clock, Calendar, FileText, Bell, ArrowRight, CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

const SELF_SERVICE_ITEMS = [
  {
    id: 'ss-profile',
    icon: <User size={15} />,
    label: 'My Profile',
    description: 'Personal info & security',
    badge: null,
  },
  {
    id: 'ss-attendance',
    icon: <Clock size={15} />,
    label: 'My Attendance',
    description: 'Shifts & time logs',
    badge: null,
  },
  {
    id: 'ss-leave',
    icon: <Calendar size={15} />,
    label: 'My Leave',
    description: '12 days remaining',
    badge: '1 pending',
  },
  {
    id: 'ss-payslips',
    icon: <FileText size={15} />,
    label: 'My Payslips',
    description: 'Last: April 2026',
    badge: 'New',
  },
  {
    id: 'ss-notifications',
    icon: <Bell size={15} />,
    label: 'My Notifications',
    description: '4 unread messages',
    badge: '4',
  },
];

export default function SelfServiceCard() {
  return (
    <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#f5f5f5]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            AM
          </div>
          <div>
            <div className="text-sm font-bold text-[#111]">Amara Mwangi</div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-[#888]">Organization Admin</span>
              <CheckCircle2 size={11} className="text-[#888]" />
            </div>
          </div>
        </div>
      </div>
      <div className="px-5 py-3 space-y-1">
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-wider mb-2">Self-Service</div>
        {SELF_SERVICE_ITEMS?.map((item) => (
          <button
            key={item?.id}
            onClick={() => toast?.success(`Opening ${item?.label}...`)}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#fafafa] transition-colors text-left group"
          >
            <div className="w-7 h-7 rounded-lg bg-[#f5f5f5] flex items-center justify-center text-[#555] flex-shrink-0 group-hover:bg-[#eee] transition-colors">
              {item?.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-[#111]">{item?.label}</div>
              <div className="text-xs text-[#aaa]">{item?.description}</div>
            </div>
            {item?.badge && (
              <span className="text-xs font-bold bg-[#111] text-white px-2 py-0.5 rounded-full flex-shrink-0">
                {item?.badge}
              </span>
            )}
            <ArrowRight size={12} className="text-[#ddd] group-hover:text-[#aaa] transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>
      <div className="border-t border-[#f5f5f5] px-5 py-3">
        <button
          onClick={() => toast?.success('Opening full self-service portal...')}
          className="w-full text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center justify-center gap-1.5"
        >
          Open self-service portal
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}