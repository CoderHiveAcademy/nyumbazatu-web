'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Sparkles, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

const QUEUE = [
  { id: 'hk1', room: '103', type: 'Standard Cleaning', assignee: 'Wanjiku M.', priority: 'high', status: 'in-progress', due: '11:00' },
  { id: 'hk2', room: '203', type: 'Standard Cleaning', assignee: 'Unassigned', priority: 'high', status: 'pending', due: '11:00' },
  { id: 'hk3', room: '108', type: 'Turndown', assignee: 'Njeri K.', priority: 'medium', status: 'pending', due: '14:00' },
  { id: 'hk4', room: '204', type: 'Inspection', assignee: 'Wanjiku M.', priority: 'medium', status: 'pending', due: '15:00' },
  { id: 'hk5', room: '101', type: 'Deep Clean', assignee: 'Odhiambo O.', priority: 'low', status: 'completed', due: '09:00' },
];

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-[#eee] text-[#555]',
  'in-progress': 'bg-[#333] text-white',
  completed: 'bg-[#f5f5f5] text-[#888]',
};

const PRIORITY_STYLES: Record<string, string> = {
  high: 'text-[#111]',
  medium: 'text-[#555]',
  low: 'text-[#aaa]',
};

interface Props { params: { assetId: string } }

export default function HousekeepingPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Housekeeping">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Housekeeping</h1>
            <p className="text-sm text-[#888] mt-0.5">Today's cleaning queue and assignments</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/portal/asset/${assetId}/housekeeping/assignments`} className="text-sm font-semibold text-[#555] bg-[#f5f5f5] px-4 py-2.5 rounded-xl hover:bg-[#eee] transition-colors">Assignments</Link>
            <Link href={`/portal/asset/${assetId}/housekeeping/queue`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              <Sparkles size={14} /> Full Queue
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Pending', value: '3', icon: <Clock size={16} /> },
            { label: 'In Progress', value: '1', icon: <Sparkles size={16} /> },
            { label: 'Completed', value: '1', icon: <CheckCircle2 size={16} /> },
            { label: 'Overdue', value: '0', icon: <AlertTriangle size={16} /> },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#888] mb-2">{s.icon}<span className="text-xs font-medium">{s.label}</span></div>
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f5f5f5]">
            <h2 className="text-sm font-bold text-[#111]">Cleaning Queue</h2>
          </div>
          {QUEUE.map((task, i) => (
            <div key={task.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < QUEUE.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-[#111]">{task.room}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-[#111]">{task.type}</div>
                <div className="text-xs text-[#888] mt-0.5">Assigned: {task.assignee} · Due: {task.due}</div>
              </div>
              <span className={`text-xs font-semibold capitalize ${PRIORITY_STYLES[task.priority]}`}>{task.priority}</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[task.status]}`}>{task.status.replace('-', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
