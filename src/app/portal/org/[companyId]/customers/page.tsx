'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';

const CUSTOMERS = [
  { id: 'c1', name: 'Amara Waweru', email: 'amara.w@gmail.com', stays: 5, lastStay: 'Apr 20, 2025', spend: 'KES 85,000', status: 'vip' },
  { id: 'c2', name: 'James Kariuki', email: 'james.k@outlook.com', stays: 2, lastStay: 'Mar 15, 2025', spend: 'KES 32,000', status: 'regular' },
  { id: 'c3', name: 'Fatuma Ali', email: 'fatuma.ali@gmail.com', stays: 8, lastStay: 'Apr 22, 2025', spend: 'KES 142,000', status: 'vip' },
  { id: 'c4', name: 'Peter Otieno', email: 'peter.o@company.co.ke', stays: 1, lastStay: 'Feb 10, 2025', spend: 'KES 18,000', status: 'new' },
];

interface Props { params: { companyId: string } }

export default function OrgCustomersPage({ params }: Props) {
  const { companyId } = params;
  const [search, setSearch] = useState('');

  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Customers">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Customers</h1>
            <p className="text-sm text-[#888] mt-0.5">{CUSTOMERS.length} registered guests</p>
          </div>
          <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Customer
          </button>
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#eee] rounded-xl text-sm text-[#333] placeholder-[#aaa] focus:outline-none focus:border-[#333] transition-colors" />
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f5f5f5]">
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Customer</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Stays</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Total Spend</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Last Stay</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {CUSTOMERS.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map((c, i) => (
                <tr key={c.id} className={`hover:bg-[#fafafa] transition-colors ${i < CUSTOMERS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#111]">{c.name}</div>
                        <div className="text-xs text-[#888]">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell text-sm text-[#555] font-tabular">{c.stays}</td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm font-bold text-[#111] font-tabular">{c.spend}</td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm text-[#555]">{c.lastStay}</td>
                  <td className="px-5 py-4 text-right">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full mr-3 ${c.status === 'vip' ? 'bg-[#111] text-white' : c.status === 'new' ? 'bg-[#eee] text-[#555]' : 'bg-[#f5f5f5] text-[#333]'}`}>{c.status}</span>
                    <Link href={`/portal/org/${companyId}/customers/${c.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors">View</Link>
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
