'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Plus, Users, ArrowRight } from 'lucide-react';

const DEPARTMENTS = [
  { id: 'd1', name: 'Management', head: 'Amara Mwangi', members: 4, asset: 'All Assets' },
  { id: 'd2', name: 'Operations', head: 'Kariuki Njoroge', members: 12, asset: 'Nairobi City Hotel' },
  { id: 'd3', name: 'Housekeeping', head: 'Wanjiku Muthoni', members: 15, asset: 'All Assets' },
  { id: 'd4', name: 'Maintenance', head: 'Odhiambo Otieno', members: 8, asset: 'All Assets' },
  { id: 'd5', name: 'Finance', head: 'Fatuma Hassan', members: 3, asset: 'All Assets' },
  { id: 'd6', name: 'Food & Beverage', head: 'Njeri Kamau', members: 5, asset: 'Kilimanjaro Lodge' },
];

interface Props { params: { companyId: string } }

export default function OrgDepartmentsPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Departments">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Departments</h1>
            <p className="text-sm text-[#888] mt-0.5">{DEPARTMENTS.length} departments</p>
          </div>
          <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> New Department
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {DEPARTMENTS.map((d) => (
            <div key={d.id} className="bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center">
                  <Users size={18} className="text-[#555]" />
                </div>
                <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-2.5 py-1 rounded-full">{d.members} members</span>
              </div>
              <div className="text-base font-bold text-[#111] mb-1">{d.name}</div>
              <div className="text-xs text-[#888] mb-1">Head: {d.head}</div>
              <div className="text-xs text-[#aaa]">{d.asset}</div>
              <div className="mt-4 pt-4 border-t border-[#f5f5f5] flex items-center justify-between">
                <Link href={`/portal/org/${companyId}/departments/${d.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1">
                  View details <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
