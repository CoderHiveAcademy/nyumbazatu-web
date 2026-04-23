'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Wrench, Plus, AlertTriangle, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const ISSUES = [
  { id: 'mi1', title: 'AC not cooling — Room 312', room: '312', severity: 'high', status: 'open', reported: '2 hours ago', assignee: 'Odhiambo O.' },
  { id: 'mi2', title: 'Leaking tap — Room 108 bathroom', room: '108', severity: 'medium', status: 'in-progress', reported: '1 day ago', assignee: 'Odhiambo O.' },
  { id: 'mi3', title: 'Broken door handle — Room 205', room: '205', severity: 'low', status: 'open', reported: '2 days ago', assignee: 'Unassigned' },
  { id: 'mi4', title: 'Boiler #2 pressure issue', room: 'Boiler Room', severity: 'high', status: 'resolved', reported: '3 days ago', assignee: 'Odhiambo O.' },
];

const SEVERITY_STYLES: Record<string, string> = {
  high: 'bg-[#111] text-white',
  medium: 'bg-[#333] text-white',
  low: 'bg-[#eee] text-[#555]',
};

const STATUS_STYLES: Record<string, string> = {
  open: 'bg-[#eee] text-[#555]',
  'in-progress': 'bg-[#333] text-white',
  resolved: 'bg-[#f5f5f5] text-[#888]',
};

interface Props { params: { assetId: string } }

export default function MaintenancePage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Maintenance">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Maintenance</h1>
            <p className="text-sm text-[#888] mt-0.5">Track and manage maintenance issues</p>
          </div>
          <Link href={`/portal/asset/${assetId}/maintenance/issues/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Report Issue
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Open Issues', value: '3', icon: <AlertTriangle size={16} /> },
            { label: 'In Progress', value: '1', icon: <Wrench size={16} /> },
            { label: 'Resolved Today', value: '1', icon: <CheckCircle2 size={16} /> },
            { label: 'Blocked Rooms', value: '1', icon: <Clock size={16} /> },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#888] mb-2">{s.icon}<span className="text-xs font-medium">{s.label}</span></div>
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f5f5f5]">
            <h2 className="text-sm font-bold text-[#111]">Active Issues</h2>
          </div>
          {ISSUES.map((issue, i) => (
            <div key={issue.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < ISSUES.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <Wrench size={15} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{issue.title}</div>
                <div className="text-xs text-[#888] mt-0.5">{issue.room} · {issue.assignee} · {issue.reported}</div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${SEVERITY_STYLES[issue.severity]}`}>{issue.severity}</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[issue.status]}`}>{issue.status.replace('-', ' ')}</span>
              <Link href={`/portal/asset/${assetId}/maintenance/issues/${issue.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1">
                View <ArrowRight size={11} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
