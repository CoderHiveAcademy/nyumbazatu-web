'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';



const STAFF = [
  { id: 's1', name: 'Kariuki Njoroge', role: 'Head Waiter', status: 'on-shift', checkIn: '07:00' },
  { id: 's2', name: 'Wanjiku Muthoni', role: 'Waitress', status: 'on-shift', checkIn: '07:00' },
  { id: 's3', name: 'Odhiambo Otieno', role: 'Chef', status: 'on-break', checkIn: '06:00' },
  { id: 's4', name: 'Fatuma Hassan', role: 'Cashier', status: 'off-shift', checkIn: null },
];

const STATUS_STYLES: Record<string, string> = {
  'on-shift': 'bg-[#111] text-white',
  'on-break': 'bg-[#eee] text-[#555]',
  'off-shift': 'bg-[#f5f5f5] text-[#888]',
};

interface Props { params: { unitId: string } }

export default function UnitStaffPage({ params }: Props) {
  const { unitId } = params;
  return (
    <PortalShell scope="unit" scopeId={unitId} scopeName="Savanna Restaurant" contextSub="Staff">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Unit Staff</h1>
            <p className="text-sm text-[#888] mt-0.5">{STAFF.filter(s => s.status === 'on-shift').length} on shift today</p>
          </div>
        </div>

        <div className="space-y-3">
          {STAFF.map((s) => (
            <div key={s.id} className="bg-white border border-[#eee] rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#111] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {s.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{s.name}</div>
                <div className="text-xs text-[#888] mt-0.5">{s.role}{s.checkIn ? ` · In: ${s.checkIn}` : ''}</div>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[s.status]}`}>{s.status.replace('-', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
