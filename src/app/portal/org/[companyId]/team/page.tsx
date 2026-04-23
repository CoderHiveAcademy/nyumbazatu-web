'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';

const TEAM = [
  { id: 'e1', name: 'Amara Mwangi', role: 'Org Admin', dept: 'Management', asset: 'All Assets', email: 'amara@savanna.co.ke', status: 'active' },
  { id: 'e2', name: 'Kariuki Njoroge', role: 'Front Desk Manager', dept: 'Operations', asset: 'Nairobi City Hotel', email: 'kariuki@savanna.co.ke', status: 'active' },
  { id: 'e3', name: 'Wanjiku Muthoni', role: 'Housekeeper', dept: 'Housekeeping', asset: 'Kilimanjaro Lodge', email: 'wanjiku@savanna.co.ke', status: 'active' },
  { id: 'e4', name: 'Odhiambo Otieno', role: 'Maintenance Tech', dept: 'Maintenance', asset: 'Mombasa Resort', email: 'odhiambo@savanna.co.ke', status: 'active' },
  { id: 'e5', name: 'Fatuma Hassan', role: 'Accountant', dept: 'Finance', asset: 'All Assets', email: 'fatuma@savanna.co.ke', status: 'on-leave' },
];

interface Props { params: { companyId: string } }

export default function OrgTeamPage({ params }: Props) {
  const { companyId } = params;
  const [search, setSearch] = useState('');
  const filtered = TEAM.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Team">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Team Directory</h1>
            <p className="text-sm text-[#888] mt-0.5">{TEAM.length} team members</p>
          </div>
          <Link href={`/portal/org/${companyId}/team/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Member
          </Link>
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search team members..."
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#eee] rounded-xl text-sm text-[#333] placeholder-[#aaa] focus:outline-none focus:border-[#333] transition-colors"
          />
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f5f5f5]">
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Name</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Role</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Asset</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className="border-b border-[#f5f5f5] last:border-0 hover:bg-[#fafafa] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {e.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#111]">{e.name}</div>
                        <div className="text-xs text-[#888]">{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <div className="text-sm text-[#333]">{e.role}</div>
                    <div className="text-xs text-[#888]">{e.dept}</div>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm text-[#555]">{e.asset}</td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${e.status === 'active' ? 'bg-[#f5f5f5] text-[#333]' : 'bg-[#eee] text-[#888]'}`}>
                      {e.status === 'active' ? 'Active' : 'On Leave'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link href={`/portal/org/${companyId}/team/${e.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PortalShell>
  );
}
