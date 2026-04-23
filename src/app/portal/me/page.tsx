'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { User, Clock, Calendar, Receipt, Bell, ArrowRight, FileText } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'My Profile', href: '/portal/me/profile', icon: <User size={18} />, desc: 'Personal details and preferences' },
  { label: 'My Attendance', href: '/portal/me/attendance', icon: <Clock size={18} />, desc: 'Check-in history and records' },
  { label: 'My Leave', href: '/portal/me/leave', icon: <Calendar size={18} />, desc: 'Leave balance and requests' },
  { label: 'Payslips', href: '/portal/me/payslips', icon: <Receipt size={18} />, desc: 'View and download payslips' },
  { label: 'Notifications', href: '/portal/me/notifications', icon: <Bell size={18} />, desc: 'Your alerts and messages' },
  { label: 'My Documents', href: '/portal/me/documents', icon: <FileText size={18} />, desc: 'Contracts, policies, and files' },
];

const RECENT_ACTIVITY = [
  { id: 'a1', text: 'Leave request approved — Apr 24–28', time: '1 hour ago' },
  { id: 'a2', text: 'March payslip available', time: 'Yesterday' },
  { id: 'a3', text: 'Attendance recorded — Apr 23, 08:02', time: 'Today' },
];

export default function SelfServiceDashboardPage() {
  return (
    <PortalShell scope="me" scopeName="Amara Mwangi" contextSub="Self-Service">
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#111] flex items-center justify-center text-white text-xl font-bold flex-shrink-0">AM</div>
          <div>
            <h1 className="text-xl font-bold text-[#111]">Welcome back, Amara</h1>
            <p className="text-sm text-[#888] mt-0.5">Org Admin · Savanna Lodges Ltd</p>
          </div>
        </div>

        {/* Summary strip */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Leave Balance', value: '12 days', sub: 'Annual leave remaining' },
            { label: 'Attendance', value: '98%', sub: 'This month' },
            { label: 'Last Payslip', value: 'Mar 2025', sub: 'KES 85,000' },
          ]?.map((s) => (
            <div key={s?.label} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-xl font-bold text-[#111] font-tabular">{s?.value}</div>
              <div className="text-xs text-[#888] mt-1">{s?.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s?.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick links */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            {QUICK_LINKS?.map((item) => (
              <Link key={item?.label} href={item?.href} className="flex items-center gap-3 bg-white border border-[#eee] rounded-2xl p-4 hover:border-[#ddd] hover:shadow-card-hover transition-all group">
                <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555] flex-shrink-0">{item?.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111]">{item?.label}</div>
                  <div className="text-xs text-[#888] mt-0.5 hidden sm:block">{item?.desc}</div>
                </div>
                <ArrowRight size={13} className="text-[#ccc] group-hover:text-[#111] transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>

          {/* Recent activity */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <h2 className="text-sm font-bold text-[#111] mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {RECENT_ACTIVITY?.map((a) => (
                <div key={a?.id} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#333] flex-shrink-0 mt-1.5" />
                  <div>
                    <div className="text-xs text-[#333] font-medium leading-snug">{a?.text}</div>
                    <div className="text-xs text-[#aaa] mt-0.5">{a?.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
