'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Layers, Plus, ArrowRight, ShoppingCart } from 'lucide-react';

const UNITS = [
  { id: 'savanna-restaurant', name: 'Savanna Restaurant', type: 'Restaurant', staff: 8, status: 'active', posEnabled: true },
  { id: 'safari-bar', name: 'Safari Bar', type: 'Bar', staff: 4, status: 'active', posEnabled: true },
  { id: 'wellness-spa', name: 'Wellness Spa', type: 'Spa', staff: 5, status: 'active', posEnabled: false },
  { id: 'reception-retail', name: 'Reception Retail', type: 'Retail', staff: 2, status: 'active', posEnabled: true },
];

interface Props { params: { assetId: string } }

export default function OperationalUnitsPage({ params }: Props) {
  const { assetId } = params;
  return (
    <PortalShell scope="asset" scopeId={assetId} scopeName="Kilimanjaro Safari Lodge" contextSub="Operational Units">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Operational Units</h1>
            <p className="text-sm text-[#888] mt-0.5">{UNITS.length} active units</p>
          </div>
          <Link href={`/portal/asset/${assetId}/units/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Unit
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UNITS.map((unit) => (
            <div key={unit.id} className="bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center">
                    <Layers size={18} className="text-[#555]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111]">{unit.name}</div>
                    <div className="text-xs text-[#888] mt-0.5">{unit.type} · {unit.staff} staff</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {unit.posEnabled && (
                    <span className="flex items-center gap-1 text-xs font-semibold bg-[#f5f5f5] text-[#555] px-2 py-1 rounded-full">
                      <ShoppingCart size={10} /> POS
                    </span>
                  )}
                  <span className="text-xs font-semibold bg-[#f5f5f5] text-[#333] px-2.5 py-1 rounded-full">{unit.status}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link href={`/portal/unit/${unit.id}`} className="flex-1 flex items-center justify-center gap-1.5 bg-[#111] text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-[#333] transition-colors">
                  Open Workspace <ArrowRight size={12} />
                </Link>
                <Link href={`/portal/asset/${assetId}/units/${unit.id}/edit`} className="flex items-center justify-center text-xs font-semibold text-[#555] bg-[#f5f5f5] px-3 py-2 rounded-xl hover:bg-[#eee] transition-colors">
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-[#eee] rounded-2xl py-4 text-sm font-semibold text-[#aaa] hover:border-[#ddd] hover:text-[#555] transition-all">
          <Layers size={16} />
          Add another operational unit
        </button>
      </div>
    </PortalShell>
  );
}
