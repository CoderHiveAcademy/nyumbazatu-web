'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { ShieldCheck, Plus, Edit2 } from 'lucide-react';

const ROLES = [
  { id: 'r1', name: 'Org Admin', desc: 'Full organization access', members: 2, scope: 'Organization' },
  { id: 'r2', name: 'Asset Manager', desc: 'Full access to assigned asset', members: 3, scope: 'Asset' },
  { id: 'r3', name: 'Front Desk', desc: 'Bookings, check-in/out, guests', members: 8, scope: 'Asset' },
  { id: 'r4', name: 'Housekeeper', desc: 'Housekeeping tasks and queue', members: 15, scope: 'Asset' },
  { id: 'r5', name: 'Maintenance Tech', desc: 'Maintenance issues and work orders', members: 8, scope: 'Asset' },
  { id: 'r6', name: 'HR Manager', desc: 'Team, leave, attendance, payroll', members: 1, scope: 'Organization' },
  { id: 'r7', name: 'Self-Service Only', desc: 'Personal workspace only', members: 10, scope: 'Self-Service' },
];

interface Props { params: { companyId: string } }

export default function OrgAccessPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Access & Roles">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Access & Roles</h1>
            <p className="text-sm text-[#888] mt-0.5">Manage roles and permissions across your organization</p>
          </div>
          <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> New Role
          </button>
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          {ROLES.map((r, i) => (
            <div key={r.id} className={`flex items-center gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < ROLES.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={16} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{r.name}</div>
                <div className="text-xs text-[#888] mt-0.5">{r.desc}</div>
              </div>
              <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-2.5 py-1 rounded-full hidden sm:block">{r.scope}</span>
              <span className="text-xs font-semibold text-[#555] bg-[#eee] px-2.5 py-1 rounded-full">{r.members} members</span>
              <button className="w-8 h-8 rounded-xl hover:bg-[#f5f5f5] flex items-center justify-center transition-colors">
                <Edit2 size={13} className="text-[#888]" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
