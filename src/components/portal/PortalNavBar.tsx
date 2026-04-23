'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, ChevronDown, Settings, LogOut, User, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface PortalNavBarProps {
  contextLabel?: string;
  contextSub?: string;
  backHref?: string;
  backLabel?: string;
}

const NOTIFICATIONS = [
  { id: 'n1', title: 'Room 204 needs inspection', time: '5 min ago' },
  { id: 'n2', title: 'New booking: Kariuki, J. — 3 nights', time: '18 min ago' },
  { id: 'n3', title: 'Payroll run due in 2 days', time: '1 hour ago' },
  { id: 'n4', title: 'Maintenance issue resolved: Boiler #2', time: '3 hours ago' },
];

export default function PortalNavBar({ contextLabel, contextSub, backHref, backLabel }: PortalNavBarProps) {
  const router = useRouter();
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);

  return (
    <header className="h-14 bg-white border-b border-[#eee] flex items-center px-6 gap-4 sticky top-0 z-30">
      {/* Back action */}
      {backHref && (
        <Link href={backHref} className="flex items-center gap-1.5 text-xs font-semibold text-[#888] hover:text-[#111] transition-colors mr-2">
          <ArrowLeft size={14} />
          {backLabel || 'Back'}
        </Link>
      )}

      {/* Context */}
      <div className="flex-1 min-w-0">
        {contextLabel && (
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#111] truncate">{contextLabel}</span>
            {contextSub && <span className="text-xs text-[#888] hidden sm:block">{contextSub}</span>}
          </div>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowUser(false); }}
            className="relative w-9 h-9 rounded-xl hover:bg-[#f5f5f5] flex items-center justify-center transition-colors"
          >
            <Bell size={17} className="text-[#555]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#111] rounded-full border-2 border-white" />
          </button>
          {showNotif && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-[#eee] rounded-2xl shadow-dropdown z-50 overflow-hidden animate-scale-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#f5f5f5]">
                <span className="text-sm font-bold text-[#111]">Notifications</span>
                <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-2 py-0.5 rounded-full">{NOTIFICATIONS.length}</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-[#fafafa] border-b border-[#f5f5f5] last:border-0 cursor-pointer">
                    <div className="w-2 h-2 rounded-full bg-[#111] flex-shrink-0 mt-1.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-[#333] font-medium leading-snug">{n.title}</div>
                      <div className="text-xs text-[#aaa] mt-0.5">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="relative">
          <button
            onClick={() => { setShowUser(!showUser); setShowNotif(false); }}
            className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-[#f5f5f5] transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-[#111] flex items-center justify-center text-white text-xs font-bold">AM</div>
            <ChevronDown size={13} className="text-[#aaa] hidden sm:block" />
          </button>
          {showUser && (
            <div className="absolute top-full right-0 mt-2 w-52 bg-white border border-[#eee] rounded-2xl shadow-dropdown z-50 overflow-hidden animate-scale-in">
              <div className="px-4 py-3 border-b border-[#f5f5f5]">
                <div className="text-sm font-bold text-[#111]">Amara Mwangi</div>
                <div className="text-xs text-[#888]">admin@savannalodges.co.ke</div>
              </div>
              <Link href="/portal/me/profile" onClick={() => setShowUser(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors">
                <User size={14} className="text-[#888]" />
                <span className="text-sm text-[#333] font-medium">My Profile</span>
              </Link>
              <Link href="/portal/me" onClick={() => setShowUser(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors">
                <Settings size={14} className="text-[#888]" />
                <span className="text-sm text-[#333] font-medium">Self-Service</span>
              </Link>
              <div className="border-t border-[#f5f5f5]">
                <button
                  onClick={() => { toast.success('Signed out'); setTimeout(() => router.push('/sign-in-register'), 600); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#f5f5f5] transition-colors text-left"
                >
                  <LogOut size={14} className="text-[#888]" />
                  <span className="text-sm text-[#333] font-medium">Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Click outside */}
      {(showNotif || showUser) && (
        <div className="fixed inset-0 z-40" onClick={() => { setShowNotif(false); setShowUser(false); }} />
      )}
    </header>
  );
}
