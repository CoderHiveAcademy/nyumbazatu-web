'use client';

import React, { useState } from 'react';
import PortalShell from '@/components/portal/PortalShell';
import { User, Mail, Phone, MapPin, Save } from 'lucide-react';

export default function MyProfilePage() {
  const [name, setName] = useState('Amara Mwangi');
  const [email, setEmail] = useState('amara@savannalodges.co.ke');
  const [phone, setPhone] = useState('+254 712 345 678');
  const [location, setLocation] = useState('Nairobi, Kenya');

  return (
    <PortalShell scope="me" scopeName="Amara Mwangi" contextSub="My Profile">
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-xl font-bold text-[#111]">My Profile</h1>
          <p className="text-sm text-[#888] mt-0.5">Manage your personal information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Avatar */}
          <div className="bg-white border border-[#eee] rounded-2xl p-6 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-[#111] flex items-center justify-center text-white text-2xl font-bold mb-4">AM</div>
            <div className="text-base font-bold text-[#111]">Amara Mwangi</div>
            <div className="text-sm text-[#888] mt-1">Org Admin</div>
            <div className="text-xs text-[#aaa] mt-0.5">Savanna Lodges Ltd</div>
            <button className="mt-4 text-xs font-semibold text-[#555] bg-[#f5f5f5] px-4 py-2 rounded-xl hover:bg-[#eee] transition-colors">
              Change Photo
            </button>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white border border-[#eee] rounded-2xl p-6">
            <h2 className="text-sm font-bold text-[#111] mb-5">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#555] mb-1.5">Full Name</label>
                <div className="relative">
                  <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input value={name} onChange={e => setName(e?.target?.value)} className="w-full pl-9 pr-4 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#555] mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input value={email} onChange={e => setEmail(e?.target?.value)} className="w-full pl-9 pr-4 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Phone</label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
                    <input value={phone} onChange={e => setPhone(e?.target?.value)} className="w-full pl-9 pr-4 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Location</label>
                  <div className="relative">
                    <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
                    <input value={location} onChange={e => setLocation(e?.target?.value)} className="w-full pl-9 pr-4 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-[#f5f5f5] flex justify-end">
              <button className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
                <Save size={14} /> Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}
