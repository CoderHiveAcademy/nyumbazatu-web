'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Package, Plus, ArrowRight, Star } from 'lucide-react';

const VENDORS = [
  { id: 'v1', name: 'Nairobi Linen Supplies', category: 'Linen & Laundry', contact: 'info@nairobilien.co.ke', rating: 4.5, status: 'active' },
  { id: 'v2', name: 'East Africa Maintenance Co.', category: 'Maintenance', contact: 'ops@eamaintenance.co.ke', rating: 4.2, status: 'active' },
  { id: 'v3', name: 'Safari Catering Ltd', category: 'Food & Beverage', contact: 'orders@safaricatering.co.ke', rating: 4.8, status: 'active' },
  { id: 'v4', name: 'TechFix Solutions', category: 'IT & Technology', contact: 'support@techfix.co.ke', rating: 3.9, status: 'inactive' },
];

interface Props { params: { companyId: string } }

export default function OrgVendorsPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Vendors">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Vendors</h1>
            <p className="text-sm text-[#888] mt-0.5">{VENDORS.length} vendors registered</p>
          </div>
          <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Vendor
          </button>
        </div>

        <div className="space-y-3">
          {VENDORS.map((v) => (
            <div key={v.id} className="bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                  <Package size={18} className="text-[#555]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111]">{v.name}</div>
                  <div className="text-xs text-[#888] mt-0.5">{v.category} · {v.contact}</div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="flex items-center gap-1 text-xs font-semibold text-[#555]">
                    <Star size={12} className="fill-[#555]" /> {v.rating}
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${v.status === 'active' ? 'bg-[#f5f5f5] text-[#333]' : 'bg-[#eee] text-[#888]'}`}>{v.status}</span>
                  <Link href={`/portal/org/${companyId}/vendors/${v.id}`} className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center gap-1">
                    View <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
