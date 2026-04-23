'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Plus, CheckCircle2, Clock } from 'lucide-react';

const TASKS = [
  { id: 't1', title: 'Restock bar supplies', assignee: 'Kariuki N.', priority: 'high', status: 'pending', due: '12:00' },
  { id: 't2', title: 'Clean kitchen equipment', assignee: 'Odhiambo O.', priority: 'medium', status: 'in-progress', due: '14:00' },
  { id: 't3', title: 'Update menu board', assignee: 'Wanjiku M.', priority: 'low', status: 'completed', due: '10:00' },
  { id: 't4', title: 'End-of-day cash count', assignee: 'Fatuma H.', priority: 'high', status: 'pending', due: '17:00' },
];

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-[#eee] text-[#555]',
  'in-progress': 'bg-[#333] text-white',
  completed: 'bg-[#f5f5f5] text-[#888]',
};

interface Props { params: { unitId: string } }

export default function UnitTasksPage({ params }: Props) {
  const { unitId } = params;
  return (
    <PortalShell scope="unit" scopeId={unitId} scopeName="Savanna Restaurant" contextSub="Tasks">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Unit Tasks</h1>
            <p className="text-sm text-[#888] mt-0.5">{TASKS.filter(t => t.status !== 'completed').length} active tasks</p>
          </div>
          <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Task
          </button>
        </div>

        <div className="space-y-3">
          {TASKS.map((task) => (
            <div key={task.id} className="bg-white border border-[#eee] rounded-2xl p-4 flex items-center gap-4">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${task.status === 'completed' ? 'bg-[#f5f5f5]' : 'bg-[#f5f5f5]'}`}>
                {task.status === 'completed' ? <CheckCircle2 size={16} className="text-[#888]" /> : <Clock size={16} className="text-[#555]" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-semibold ${task.status === 'completed' ? 'text-[#888] line-through' : 'text-[#111]'}`}>{task.title}</div>
                <div className="text-xs text-[#888] mt-0.5">{task.assignee} · Due: {task.due}</div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[task.status]}`}>{task.status.replace('-', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
