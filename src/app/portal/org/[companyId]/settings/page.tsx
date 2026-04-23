'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { Settings, Building2, Bell, ShieldCheck, Globe, Palette } from 'lucide-react';

interface Props { params: { companyId: string } }

export default function OrgSettingsPage({ params }: Props) {
  const { companyId } = params;
  const [orgName, setOrgName] = useState('Savanna Lodges Ltd');
  const [country, setCountry] = useState('Kenya');
  const [timezone, setTimezone] = useState('Africa/Nairobi');

  return (
    <PortalShell scope="org" scopeId={companyId} scopeName="Savanna Lodges Ltd" contextSub="Settings">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">Organization Settings</h1>
          <p className="text-sm text-[#888] mt-0.5">Manage your organization configuration</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {/* General */}
            <div className="bg-white border border-[#eee] rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <Building2 size={16} className="text-[#555]" />
                <h2 className="text-sm font-bold text-[#111]">General</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Organization Name</label>
                  <input value={orgName} onChange={e => setOrgName(e.target.value)} className="w-full px-3.5 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#555] mb-1.5">Country</label>
                    <input value={country} onChange={e => setCountry(e.target.value)} className="w-full px-3.5 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#555] mb-1.5">Timezone</label>
                    <input value={timezone} onChange={e => setTimezone(e.target.value)} className="w-full px-3.5 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                  </div>
                </div>
              </div>
              <div className="mt-5 pt-5 border-t border-[#f5f5f5] flex justify-end">
                <button className="bg-[#111] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#333] transition-colors">Save Changes</button>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white border border-[#eee] rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <Bell size={16} className="text-[#555]" />
                <h2 className="text-sm font-bold text-[#111]">Notifications</h2>
              </div>
              {[
                { id: 'n1', label: 'Booking alerts', desc: 'New bookings and cancellations' },
                { id: 'n2', label: 'Payroll reminders', desc: 'Upcoming payroll runs' },
                { id: 'n3', label: 'Maintenance alerts', desc: 'New maintenance issues' },
                { id: 'n4', label: 'Leave requests', desc: 'New leave requests from staff' },
              ].map((n) => (
                <div key={n.id} className="flex items-center justify-between py-3 border-b border-[#f5f5f5] last:border-0">
                  <div>
                    <div className="text-sm font-medium text-[#111]">{n.label}</div>
                    <div className="text-xs text-[#888]">{n.desc}</div>
                  </div>
                  <div className="w-10 h-5 bg-[#111] rounded-full relative cursor-pointer flex-shrink-0">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar settings */}
          <div className="space-y-4">
            {[
              { icon: <ShieldCheck size={16} />, label: 'Security', desc: 'Two-factor auth, sessions' },
              { icon: <Globe size={16} />, label: 'Integrations', desc: 'Connected products and APIs' },
              { icon: <Palette size={16} />, label: 'Branding', desc: 'Logo, colors, identity' },
            ].map((item) => (
              <div key={item.label} className="bg-white border border-[#eee] rounded-2xl p-5 cursor-pointer hover:border-[#ddd] hover:shadow-card-hover transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555]">{item.icon}</div>
                  <span className="text-sm font-bold text-[#111]">{item.label}</span>
                </div>
                <p className="text-xs text-[#888]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
