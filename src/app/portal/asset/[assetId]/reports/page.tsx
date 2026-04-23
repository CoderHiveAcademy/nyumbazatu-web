'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { BarChart2, ArrowRight } from 'lucide-react';

const REPORT_TYPES = [
  { id: 'occ', label: 'Occupancy Report', desc: 'Room occupancy trends and forecasts', href: 'reports/occupancy' },
  { id: 'rev', label: 'Revenue Report', desc: 'Revenue by room type, period, and channel', href: 'reports/revenue' },
  { id: 'bk', label: 'Booking Report', desc: 'Booking sources, lead times, and patterns', href: 'reports/bookings' },
  { id: 'hk', label: 'Housekeeping Report', desc: 'Cleaning performance and turnaround times', href: 'reports/housekeeping' },
  { id: 'mt', label: 'Maintenance Report', desc: 'Issue frequency, resolution times, costs', href: 'reports/maintenance' },
];

interface Props { params: { assetId: string } }

export default function AssetReportsPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Reports">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">Asset Reports</h1>
          <p className="text-sm text-[#888] mt-0.5">Operational analytics for Kilimanjaro Safari Lodge</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {REPORT_TYPES.map((r) => (
            <Link
              key={r.id}
              href={`/portal/asset/${assetId}/${r.href}`}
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
