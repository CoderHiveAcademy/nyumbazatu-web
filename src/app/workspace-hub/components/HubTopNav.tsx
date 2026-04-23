'use client';

import React, { useState } from 'react';
import { Bell, ChevronDown, Settings, LogOut, User, CheckCircle2, Building2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const COMPANIES = [
  { id: 'savanna-lodges', name: 'Savanna Lodges Ltd', type: 'Hospitality', assets: 3, verified: true },
  { id: 'nairobi-rentals', name: 'Nairobi Rentals Co.', type: 'Rental', assets: 1, verified: false },
];

const NOTIFICATIONS = [
  { id: 'notif-001', title: 'Room 204 needs inspection', time: '5 min ago', type: 'alert' },
  { id: 'notif-002', title: 'New booking: Kariuki, J. — 3 nights', time: '18 min ago', type: 'booking' },
  { id: 'notif-003', title: 'Payroll run due in 2 days', time: '1 hour ago', type: 'payroll' },
  { id: 'notif-004', title: 'Maintenance issue resolved: Boiler #2', time: '3 hours ago', type: 'maintenance' },
];

interface Props {
  activeCompany: string;
  onCompanyChange: (id: string) => void;
}

export default function HubTopNav({ activeCompany, onCompanyChange }: Props) {
  const router = useRouter();
  const [showCompanyMenu, setShowCompanyMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const company = COMPANIES.find((c) => c.id === activeCompany) || COMPANIES[0];

  const handleSignOut = () => {
    toast.success('Signed out successfully');
    setTimeout(() => router.push('/sign-in-register'), 800);
  };

  return (
    <nav className="bg-white border-b border-[#eee] sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + company switcher */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/images/logo-black-1776758717895.png"
                alt="NyumbaZatu logo"
                className="h-7 w-auto"
              />
              <span className="text-sm font-bold text-[#111] hidden sm:block">NyumbaZatu</span>
            </div>

            <div className="h-5 w-px bg-[#eee]" />

            {/* Company switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowCompanyMenu(!showCompanyMenu);
                  setShowUserMenu(false);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f5f5f5] transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {company.name.charAt(0)}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-[#111] max-w-[130px] truncate">{company.name}</span>
                    {company.verified && (
                      <CheckCircle2 size={13} className="text-[#555] flex-shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-[#888]">{company.type} · {company.assets} assets</div>
                </div>
                <ChevronDown size={14} className="text-[#aaa] flex-shrink-0" />
              </button>

              {showCompanyMenu && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-[#eee] rounded-2xl shadow-dropdown z-50 overflow-hidden animate-scale-in">
                  <div className="px-4 py-3 border-b border-[#f5f5f5]">
                    <span className="text-xs font-semibold text-[#aaa] uppercase tracking-wider">Your Companies</span>
                  </div>
                  {COMPANIES.map((c) => (
                    <button
                      key={`company-switch-${c.id}`}
                      onClick={() => {
                        onCompanyChange(c.id);
                        setShowCompanyMenu(false);
                        toast.success(`Switched to ${c.name}`);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[#f5f5f5] transition-colors text-left ${activeCompany === c.id ? 'bg-[#fafafa]' : ''}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#111] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-[#111] truncate">{c.name}</span>
                          {c.verified && <CheckCircle2 size={12} className="text-[#555] flex-shrink-0" />}
                        </div>
                        <div className="text-xs text-[#888]">{c.type} · {c.assets} assets</div>
                      </div>
                      {activeCompany === c.id && (
                        <div className="w-2 h-2 rounded-full bg-[#111] flex-shrink-0" />
                      )}
                    </button>
                  ))}
                  <div className="border-t border-[#f5f5f5] px-4 py-3">
                    <button
                      onClick={() => { router.push('/onboarding-wizard'); setShowCompanyMenu(false); }}
                      className="w-full flex items-center gap-2 text-sm font-semibold text-[#555] hover:text-[#111] transition-colors"
                    >
                      <Building2 size={15} />
                      Add another company
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center: hub label */}
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-xs font-semibold text-[#aaa] uppercase tracking-widest">Workspace Hub</span>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowUserMenu(false);
                  setShowCompanyMenu(false);
                }}
                className="relative w-9 h-9 rounded-xl hover:bg-[#f5f5f5] flex items-center justify-center transition-colors"
              >
                <Bell size={18} className="text-[#555]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#111] rounded-full border-2 border-white" />
              </button>

              {showNotifications && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-[#eee] rounded-2xl shadow-dropdown z-50 overflow-hidden animate-scale-in">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[#f5f5f5]">
                    <span className="text-sm font-bold text-[#111]">Notifications</span>
                    <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-2 py-0.5 rounded-full">{NOTIFICATIONS.length} new</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {NOTIFICATIONS.map((n) => (
                      <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-[#fafafa] transition-colors border-b border-[#f5f5f5] last:border-0 cursor-pointer">
                        <div className="w-2 h-2 rounded-full bg-[#111] flex-shrink-0 mt-1.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-[#333] font-medium leading-snug">{n.title}</div>
                          <div className="text-xs text-[#aaa] mt-0.5">{n.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-3 border-t border-[#f5f5f5]">
                    <button className="text-xs font-semibold text-[#555] hover:text-[#111] transition-colors">
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setShowNotifications(false);
                  setShowCompanyMenu(false);
                }}
                className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-[#f5f5f5] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold">
                  AM
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-semibold text-[#111]">Amara Mwangi</div>
                  <div className="text-xs text-[#888]">Org Admin</div>
                </div>
                <ChevronDown size={14} className="text-[#aaa] hidden sm:block" />
              </button>

              {showUserMenu && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-[#eee] rounded-2xl shadow-dropdown z-50 overflow-hidden animate-scale-in">
                  <div className="px-4 py-3 border-b border-[#f5f5f5]">
                    <div className="text-sm font-bold text-[#111]">Amara Mwangi</div>
                    <div className="text-xs text-[#888]">admin@savannalodges.co.ke</div>
                  </div>
                  {[
                    { icon: <User size={15} />, label: 'My Profile', action: () => {} },
                    { icon: <Settings size={15} />, label: 'Account Settings', action: () => {} },
                  ].map((item) => (
                    <button
                      key={`user-menu-${item.label}`}
                      onClick={() => { item.action(); setShowUserMenu(false); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors text-left"
                    >
                      <span className="text-[#888]">{item.icon}</span>
                      <span className="text-sm text-[#333] font-medium">{item.label}</span>
                    </button>
                  ))}
                  <div className="border-t border-[#f5f5f5]">
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors text-left"
                    >
                      <LogOut size={15} className="text-[#888]" />
                      <span className="text-sm text-[#333] font-medium">Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Click outside overlay */}
      {(showCompanyMenu || showUserMenu || showNotifications) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowCompanyMenu(false);
            setShowUserMenu(false);
            setShowNotifications(false);
          }}
        />
      )}
    </nav>
  );
}