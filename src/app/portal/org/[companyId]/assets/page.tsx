'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import Link from 'next/link';
import { Hotel, Plus, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';

const ASSETS = [
  { id: 'kili-lodge', name: 'Kilimanjaro Safari Lodge', city: 'Arusha, Tanzania', type: 'Lodge', rooms: 48, status: 'operational', alerts: 3 },
  { id: 'nairobi-hotel', name: 'Nairobi City Hotel', city: 'Nairobi, Kenya', type: 'Hotel', rooms: 120, status: 'operational', alerts: 1 },
  { id: 'mombasa-resort', name: 'Mombasa Beach Resort', city: 'Mombasa, Kenya', type: 'Resort', rooms: 64, status: 'operational', alerts: 0 },
];

interface Props { params: { companyId: string } }

export default function OrgAssetsPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Assets">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Assets</h1>
            <p className="text-sm text-[#888] mt-0.5">{ASSETS.length} properties under management</p>
          </div>
          <Link href={`/portal/org/${companyId}/assets/new`} className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
            <Plus size={15} /> Add Asset
          </Link>
        </div>

        <div className="space-y-3">
          {ASSETS.map((a) => (
            <div key={a.id} className="bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                  <Hotel size={20} className="text-[#555]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#111]">{a.name}</div>
                  <div className="text-xs text-[#888] mt-0.5">{a.city} · {a.type} · {a.rooms} rooms</div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {a.alerts > 0
                    ? <span className="flex items-center gap-1 text-xs font-semibold bg-[#111] text-white px-2.5 py-1 rounded-full"><AlertTriangle size={11} />{a.alerts}</span>
                    : <span className="flex items-center gap-1 text-xs font-semibold bg-[#f5f5f5] text-[#888] px-2.5 py-1 rounded-full"><CheckCircle2 size={11} />Clear</span>
                  }
                  <Link href={`/portal/asset/${a.id}`} className="flex items-center gap-1.5 bg-[#111] text-white text-xs font-semibold px-3.5 py-2 rounded-xl hover:bg-[#333] transition-colors">
                    Open <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-[#f5f5f5]">
                {['Edit', 'Services', 'Units'].map((action) => (
                  <Link
                    key={action}
                    href={`/portal/org/${companyId}/assets/${a.id}/${action.toLowerCase()}`}
                    className="text-xs font-semibold text-[#555] bg-[#f5f5f5] hover:bg-[#eee] px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {action}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
