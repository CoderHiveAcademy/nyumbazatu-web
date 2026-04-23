'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Play, FileText, Settings, ArrowRight } from 'lucide-react';

const PAYROLL_STATS = [
  { id: 'ps1', label: 'Total Payroll', value: 'KES 1.2M', sub: 'This month' },
  { id: 'ps2', label: 'Employees', value: '47', sub: 'On payroll' },
  { id: 'ps3', label: 'Last Run', value: 'Mar 28', sub: 'Completed' },
  { id: 'ps4', label: 'Next Run', value: 'Apr 28', sub: 'In 5 days' },
];

const RECENT_RUNS = [
  { id: 'pr1', month: 'March 2025', employees: 47, total: 'KES 1.2M', status: 'completed', date: 'Mar 28, 2025' },
  { id: 'pr2', month: 'February 2025', employees: 45, total: 'KES 1.15M', status: 'completed', date: 'Feb 26, 2025' },
  { id: 'pr3', month: 'January 2025', employees: 44, total: 'KES 1.1M', status: 'completed', date: 'Jan 29, 2025' },
];

interface Props { params: { companyId: string } }

export default function OrgPayrollPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Payroll">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Payroll</h1>
            <p className="text-sm text-[#888] mt-0.5">Manage payroll runs and payslips</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/org/${companyId}/payroll/settings`} className="flex items-center gap-1.5 text-sm font-semibold text-[#555] bg-[#f5f5f5] px-4 py-2.5 rounded-xl hover:bg-[#eee] transition-colors">
              <Settings size={14} /> Settings
            </Link>
            <Link href={`/portal/org/${companyId}/payroll/runs`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              <Play size={14} /> Run Payroll
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PAYROLL_STATS.map((s) => (
            <div key={s.id} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f5f5f5] flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#111]">Recent Payroll Runs</h2>
            <Link href={`/portal/org/${companyId}/payroll/runs`} className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors flex items-center gap-1">
              View all <ArrowRight size={11} />
            </Link>
          </div>
          {RECENT_RUNS.map((r, i) => (
            <div key={r.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < RECENT_RUNS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <FileText size={15} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{r.month}</div>
                <div className="text-xs text-[#888] mt-0.5">{r.employees} employees · {r.date}</div>
              </div>
              <div className="text-sm font-bold text-[#111] font-tabular">{r.total}</div>
              <span className="text-xs font-semibold bg-[#f5f5f5] text-[#555] px-2.5 py-1 rounded-full">{r.status}</span>
              <Link href={`/portal/org/${companyId}/payroll/runs/${r.id}`} className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors">View</Link>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
