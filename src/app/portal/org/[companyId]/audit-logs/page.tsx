'use client';

import React from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { FileText, User, Clock } from 'lucide-react';

const AUDIT_LOGS = [
  { id: 'al1', action: 'Booking created', user: 'Kariuki Njoroge', detail: 'Booking #BK-2025-0412 for Amara Waweru', time: '5 min ago', module: 'Bookings' },
  { id: 'al2', action: 'Room status updated', user: 'Wanjiku Muthoni', detail: 'Room 204 → Clean', time: '18 min ago', module: 'Housekeeping' },
  { id: 'al3', action: 'Payroll run initiated', user: 'Amara Mwangi', detail: 'April 2025 payroll run started', time: '1 hour ago', module: 'Payroll' },
  { id: 'al4', action: 'Staff member added', user: 'Amara Mwangi', detail: 'Njeri Kamau added to F&B department', time: '3 hours ago', module: 'Team' },
  { id: 'al5', action: 'Leave request approved', user: 'Amara Mwangi', detail: 'Odhiambo Otieno — 1 day sick leave', time: 'Yesterday', module: 'Leave' },
  { id: 'al6', action: 'Settings updated', user: 'Amara Mwangi', detail: 'Notification preferences changed', time: '2 days ago', module: 'Settings' },
];

interface Props { params: { companyId: string } }

export default function OrgAuditLogsPage({ params }: Props) {
  const { companyId } = params;
  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Audit Logs">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">Audit Logs</h1>
          <p className="text-sm text-[#888] mt-0.5">Complete activity trail for your organization</p>
        </div>

        <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
          {AUDIT_LOGS.map((log, i) => (
            <div key={log.id} className={`flex items-start gap-4 px-5 py-4 hover:bg-[#fafafa] transition-colors ${i < AUDIT_LOGS.length - 1 ? 'border-b border-[#f5f5f5]' : ''}`}>
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                <FileText size={15} className="text-[#555]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-[#111]">{log.action}</span>
                  <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-2 py-0.5 rounded-full">{log.module}</span>
                </div>
                <div className="text-xs text-[#888] mt-0.5">{log.detail}</div>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="flex items-center gap-1 text-xs text-[#aaa]">
                    <User size={11} /> {log.user}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#aaa]">
                    <Clock size={11} /> {log.time}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalShell>
  );
}
