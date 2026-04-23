'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';


const ATTENDANCE = [
  { id: 'at1', date: 'Apr 23, 2025', checkIn: '08:02', checkOut: '17:05', hours: '9h 3m', status: 'present' },
  { id: 'at2', date: 'Apr 22, 2025', checkIn: '07:58', checkOut: '17:00', hours: '9h 2m', status: 'present' },
  { id: 'at3', date: 'Apr 21, 2025', checkIn: '08:15', checkOut: '17:10', hours: '8h 55m', status: 'present' },
  { id: 'at4', date: 'Apr 20, 2025', checkIn: null, checkOut: null, hours: '—', status: 'absent' },
  { id: 'at5', date: 'Apr 19, 2025', checkIn: '08:00', checkOut: '17:00', hours: '9h 0m', status: 'present' },
];

const STATUS_STYLES: Record<string, string> = {
  present: 'bg-[#f5f5f5] text-[#333]',
  absent: 'bg-[#111] text-white',
  late: 'bg-[#eee] text-[#555]',
};

export default function MyAttendancePage() {
  return (
    <PortalShell scope="me" scopeName="Amara Mwangi" contextSub="My Attendance">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">My Attendance</h1>
          <p className="text-sm text-[#888] mt-0.5">Your attendance records this month</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Days Present', value: '18', sub: 'This month' },
            { label: 'Days Absent', value: '1', sub: 'This month' },
            { label: 'Attendance Rate', value: '95%', sub: 'This month' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-[#eee] rounded-2xl p-5">
              <div className="text-2xl font-bold text-[#111] font-tabular">{s.value}</div>
              <div className="text-xs text-[#888] mt-1">{s.label}</div>
              <div className="text-xs text-[#aaa] mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f5f5f5]">
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Date</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Check In</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Check Out</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Hours</th>
                <th className="text-left text-xs font-semibold text-[#aaa] uppercase tracking-wider px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {ATTENDANCE.map((a, i) => (
                <tr key={a.id} className={`hover:bg-[#fafafa] transition-colors ${i < ATTENDANCE.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                  <td className="px-5 py-4 text-sm font-medium text-[#111]">{a.date}</td>
                  <td className="px-5 py-4 hidden md:table-cell text-sm text-[#555] font-tabular">{a.checkIn || '—'}</td>
                  <td className="px-5 py-4 hidden md:table-cell text-sm text-[#555] font-tabular">{a.checkOut || '—'}</td>
                  <td className="px-5 py-4 hidden lg:table-cell text-sm text-[#555] font-tabular">{a.hours}</td>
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
