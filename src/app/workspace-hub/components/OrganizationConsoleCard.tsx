'use client';

import React from 'react';
import { Users, Hotel, ArrowRight, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';


const ORG_STATS = [
  { id: 'stat-assets', label: 'Assets', value: '3', icon: <Hotel size={15} />, trend: null },
  { id: 'stat-staff', label: 'Staff', value: '47', icon: <Users size={15} />, trend: '+2 this month' },
  { id: 'stat-occupancy', label: 'Avg Occupancy', value: '74%', icon: <TrendingUp size={15} />, trend: '+6% vs last week' },
];

const PENDING_ACTIONS = [
  { id: 'action-001', label: 'Payroll run due in 2 days', type: 'warning', icon: <Clock size={14} /> },
  { id: 'action-002', label: '3 leave requests awaiting approval', type: 'info', icon: <AlertCircle size={14} /> },
  { id: 'action-003', label: 'Verification documents uploaded', type: 'success', icon: <CheckCircle2 size={14} /> },
];

const ACTION_STYLES: Record<string, string> = {
  warning: 'text-[#555] bg-[#f5f5f5]',
  info: 'text-[#333] bg-[#eee]',
  success: 'text-[#111] bg-[#e8e8e8]',
};

export default function OrganizationConsoleCard() {
  return (
    <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#f5f5f5] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#111] flex items-center justify-center text-white font-bold text-sm">
            S
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-[#111]">Savanna Lodges Ltd</span>
              <CheckCircle2 size={14} className="text-[#555]" />
            </div>
            <div className="text-xs text-[#888]">Organization Console · Hospitality</div>
          </div>
        </div>
        <a
          href="/portal/org/savanna-lodges"
          className="flex items-center gap-1.5 bg-[#111] text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-[#333] active:scale-[0.99] transition-all duration-150"
        >
          Open Console
          <ArrowRight size={13} />
        </a>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 divide-x divide-[#f5f5f5] border-b border-[#f5f5f5]">
        {ORG_STATS.map((stat) => (
          <div key={stat.id} className="px-5 py-4">
            <div className="flex items-center gap-1.5 text-[#888] mb-1">
              {stat.icon}
              <span className="text-xs font-medium">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-[#111] font-tabular">{stat.value}</div>
            {stat.trend && (
              <div className="text-xs text-[#888] mt-0.5">{stat.trend}</div>
            )}
          </div>
        ))}
      </div>

      {/* Pending actions */}
      <div className="px-6 py-4">
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-wider mb-3">Needs Attention</div>
        <div className="space-y-2">
          {PENDING_ACTIONS.map((action) => (
            <div
              key={action.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-[#fafafa] border border-[#f5f5f5] cursor-pointer hover:border-[#eee] transition-colors"
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${ACTION_STYLES[action.type]}`}>
                {action.icon}
              </div>
              <span className="text-sm text-[#333] font-medium">{action.label}</span>
              <ArrowRight size={13} className="ml-auto text-[#ccc]" />
            </div>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="px-6 pb-5">
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Team', href: '/portal/org/savanna-lodges/team' },
            { label: 'Payroll', href: '/portal/org/savanna-lodges/payroll' },
            { label: 'Assets', href: '/portal/org/savanna-lodges/assets' },
            { label: 'Reports', href: '/portal/org/savanna-lodges/reports' },
            { label: 'Billing', href: '/portal/org/savanna-lodges/billing' },
            { label: 'Settings', href: '/portal/org/savanna-lodges/settings' },
          ].map((link) => (
            <a
              key={`org-quick-${link.label}`}
              href={link.href}
              className="text-xs font-semibold text-[#555] bg-[#f5f5f5] hover:bg-[#eee] px-3 py-1.5 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}