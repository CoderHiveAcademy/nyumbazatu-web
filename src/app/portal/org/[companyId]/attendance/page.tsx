'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Search } from 'lucide-react';

const ATTENDANCE = [
  { id: 'at1', name: 'Kariuki Njoroge', dept: 'Operations', date: 'Apr 23', checkIn: '08:02', checkOut: '17:05', status: 'present' },
  { id: 'at2', name: 'Wanjiku Muthoni', dept: 'Housekeeping', date: 'Apr 23', checkIn: '07:55', checkOut: '16:58', status: 'present' },
  { id: 'at3', name: 'Odhiambo Otieno', dept: 'Maintenance', date: 'Apr 23', checkIn: '09:15', checkOut: null, status: 'late' },
  { id: 'at4', name: 'Fatuma Hassan', dept: 'Finance', date: 'Apr 23', checkIn: null, checkOut: null, status: 'absent' },
  { id: 'at5', name: 'Njeri Kamau', dept: 'F&B', date: 'Apr 23', checkIn: '08:00', checkOut: '17:00', status: 'present' },
];

const STATUS_STYLES: Record<string, string> = {
  present: 'bg-[#f5f5f5] text-[#333]',
  late: 'bg-[#eee] text-[#555]',
  absent: 'bg-[#111] text-white',
};

interface Props { params: { companyId: string } }

export default function OrgAttendancePage({ params }: Props) {
  const { companyId } = params;
  const [search, setSearch] = useState('');

  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Attendance">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#111]">Attendance Overview</h1>
            <p className="text-sm text-[#888] mt-0.5">Today · April 23, 2025</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold bg-[#f5f5f5] text-[#333] px-3 py-1.5 rounded-full">Present: 38</span>
            <span className="text-xs font-semibold bg-[#eee] text-[#555] px-3 py-1.5 rounded-full">Late: 4</span>
            <span className="text-xs font-semibold bg-[#111] text-white px-3 py-1.5 rounded-full">Absent: 5</span>
          </div>
        </div>

        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search staff..." className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#eee] rounded-xl text-sm text-[#333] placeholder-[#aaa] focus:outline-none focus:border-[#333] transition-colors" />
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f5f5f5]">
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Staff</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Department</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Check In</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Check Out</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {ATTENDANCE.filter(a => a.name.toLowerCase().includes(search.toLowerCase())).map((a, i) => (
                <tr key={a.id} className={`hover:bg-[#fafafa] transition-colors ${i < ATTENDANCE.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {a.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="text-sm font-semibold text-[#111]">{a.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell text-sm text-[#555]">{a.dept}</td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm text-[#333] font-tabular">{a.checkIn || '—'}</td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm text-[#333] font-tabular">{a.checkOut || '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[a.status]}`}>{a.status}</span>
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
