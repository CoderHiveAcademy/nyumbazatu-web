'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { TrendingUp, Users, Hotel, DollarSign, AlertTriangle, CheckCircle2, Clock, ArrowRight, Activity } from 'lucide-react';
import Link from 'next/link';

const KPI_DATA = [
  { id: 'k1', label: 'Total Assets', value: '3', sub: 'All operational', icon: <Hotel size={18} />, trend: null },
  { id: 'k2', label: 'Total Staff', value: '47', sub: '+2 this month', icon: <Users size={18} />, trend: 'up' },
  { id: 'k3', label: 'Avg Occupancy', value: '74%', sub: '+6% vs last week', icon: <TrendingUp size={18} />, trend: 'up' },
  { id: 'k4', label: 'Monthly Revenue', value: 'KES 2.4M', sub: '+12% vs last month', icon: <DollarSign size={18} />, trend: 'up' },
];

const ALERTS = [
  { id: 'a1', text: 'Payroll run due in 2 days', type: 'warning', icon: <Clock size={14} /> },
  { id: 'a2', text: '3 leave requests awaiting approval', type: 'info', icon: <AlertTriangle size={14} /> },
  { id: 'a3', text: 'Verification documents uploaded', type: 'success', icon: <CheckCircle2 size={14} /> },
];

const ACTIVITY = [
  { id: 'ac1', text: 'New booking: Kariuki, J. — Kilimanjaro Lodge', time: '5 min ago' },
  { id: 'ac2', text: 'Room 204 marked clean — Nairobi City Hotel', time: '18 min ago' },
  { id: 'ac3', text: 'Payslip generated for March — 47 employees', time: '1 hour ago' },
  { id: 'ac4', text: 'Maintenance issue resolved: Boiler #2', time: '3 hours ago' },
  { id: 'ac5', text: 'New staff member added: Wanjiku, M.', time: 'Yesterday' },
];

interface Props { params: { companyId: string } }

export default function OrgDashboardPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Organization Console">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Organization Dashboard</h1>
            <p className="text-sm text-[#888] mt-0.5">Savanna Lodges Ltd · Hospitality</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#555] bg-[#f5f5f5] px-3 py-1.5 rounded-full">
              <CheckCircle2 size={12} /> Verified
            </span>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_DATA.map((k) => (
            <div key={k.id} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555]">{k.icon}</div>
                {k.trend === 'up' && <TrendingUp size={14} className="text-[#555]" />}
              </div>
              <div className="text-2xl font-bold text-[#111] font-tabular">{k.value}</div>
              <div className="text-xs text-[#888] mt-1">{k.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alerts */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <h2 className="text-sm font-bold text-[#111] mb-4">Needs Attention</h2>
            <div className="space-y-2">
              {ALERTS.map((a) => (
                <div key={a.id} className="flex items-center gap-3 p-3 bg-[#fafafa] rounded-xl border border-[#f5f5f5]">
                  <div className="w-7 h-7 rounded-lg bg-[#eee] flex items-center justify-center text-[#555] flex-shrink-0">{a.icon}</div>
                  <span className="text-sm text-[#333] font-medium flex-1">{a.text}</span>
                  <ArrowRight size={13} className="text-[#ccc]" />
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <h2 className="text-sm font-bold text-[#111] mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Add Staff', href: `/portal/org/${companyId}/team/new` },
                { label: 'Run Payroll', href: `/portal/org/${companyId}/payroll/runs` },
                { label: 'View Assets', href: `/portal/org/${companyId}/assets` },
                { label: 'Reports', href: `/portal/org/${companyId}/reports` },
                { label: 'Billing', href: `/portal/org/${companyId}/billing` },
                { label: 'Settings', href: `/portal/org/${companyId}/settings` },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-center text-xs font-semibold text-[#555] bg-[#f5f5f5] hover:bg-[#eee] px-3 py-3 rounded-xl transition-colors text-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Activity feed */}
          <div className="bg-white border border-[#eee] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Activity size={14} className="text-[#888]" />
              <h2 className="text-sm font-bold text-[#111]">Recent Activity</h2>
            </div>
            <div className="space-y-3">
              {ACTIVITY.map((a) => (
                <div key={a.id} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#333] flex-shrink-0 mt-1.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#333] font-medium leading-snug">{a.text}</div>
                    <div className="text-xs text-[#aaa] mt-0.5">{a.time}</div>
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
