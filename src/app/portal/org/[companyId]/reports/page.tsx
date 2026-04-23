'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { BarChart2, ArrowRight } from 'lucide-react';

const REPORT_TYPES = [
  { id: 'ops', label: 'Operations Reports', desc: 'Daily operations, check-ins, check-outs', href: 'reports/operations' },
  { id: 'occ', label: 'Occupancy Reports', desc: 'Room occupancy trends and forecasts', href: 'reports/occupancy' },
  { id: 'rev', label: 'Revenue Reports', desc: 'Revenue by asset, period, and service', href: 'reports/revenue' },
  { id: 'att', label: 'Attendance Reports', desc: 'Staff attendance and punctuality', href: 'reports/attendance' },
  { id: 'pay', label: 'Payroll Reports', desc: 'Payroll costs and breakdowns', href: 'reports/payroll' },
  { id: 'cust', label: 'Custom Reports', desc: 'Build and save custom report views', href: 'reports/custom' },
];

interface Props { params: { companyId: string } }

export default function OrgReportsPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Reports">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">Reports</h1>
          <p className="text-sm text-[#888] mt-0.5">Organization-wide analytics and reporting</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REPORT_TYPES.map((r) => (
            <Link
              key={r.id}
              href={`/portal/org/${companyId}/${r.href}`}
              className="flex items-center gap-4 bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <BarChart2 size={18} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{r.label}</div>
                <div className="text-xs text-[#888] mt-0.5">{r.desc}</div>
              </div>
              <ArrowRight size={14} className="text-[#ccc] group-hover:text-[#111] transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
