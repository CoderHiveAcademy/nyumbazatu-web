'use client';

import React from 'react';
import {
  Hotel, Users, ShoppingCart, CreditCard, BarChart3,
  Calendar, Wrench, Home, ArrowRight, CheckCircle2, Lock
} from 'lucide-react';
import { toast } from 'sonner';

const SERVICES = [
  {
    id: 'svc-bookings',
    icon: <Hotel size={16} />,
    label: 'Bookings',
    description: 'Reservations & front desk',
    enabled: true,
    native: true,
  },
  {
    id: 'svc-housekeeping',
    icon: <Home size={16} />,
    label: 'Housekeeping',
    description: 'Cleaning & inspections',
    enabled: true,
    native: true,
  },
  {
    id: 'svc-maintenance',
    icon: <Wrench size={16} />,
    label: 'Maintenance',
    description: 'Issues & work orders',
    enabled: true,
    native: true,
  },
  {
    id: 'svc-events',
    icon: <Calendar size={16} />,
    label: 'Events',
    description: 'Venue & event management',
    enabled: true,
    native: true,
  },
  {
    id: 'svc-hr',
    icon: <Users size={16} />,
    label: 'HR & Payroll',
    description: 'Depar HR · Staff & payroll',
    enabled: true,
    native: false,
    badge: 'Depar',
  },
  {
    id: 'svc-pos',
    icon: <ShoppingCart size={16} />,
    label: 'Point of Sale',
    description: 'Depar POS · Restaurant & retail',
    enabled: true,
    native: false,
    badge: 'Depar',
  },
  {
    id: 'svc-finance',
    icon: <CreditCard size={16} />,
    label: 'Finance',
    description: 'Depar Finance · Revenue & invoicing',
    enabled: false,
    native: false,
    badge: 'Depar',
  },
  {
    id: 'svc-crm',
    icon: <BarChart3 size={16} />,
    label: 'CRM',
    description: 'Depar CRM · Guest relations',
    enabled: false,
    native: false,
    badge: 'Depar',
  },
];

export default function EnabledServicesPanel() {
  const enabledCount = SERVICES?.filter((s) => s?.enabled)?.length;

  return (
    <div className="bg-white border border-[#eee] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#f5f5f5] flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-[#111]">Enabled Services</div>
          <div className="text-xs text-[#888] mt-0.5">{enabledCount} of {SERVICES?.length} active</div>
        </div>
        <button
          onClick={() => toast?.success('Opening Services configuration...')}
          className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors flex items-center gap-1"
        >
          Manage
          <ArrowRight size={12} />
        </button>
      </div>
      {/* Progress bar */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-[#888]">Service activation</span>
          <span className="text-xs font-bold text-[#111] font-tabular">{Math.round((enabledCount / SERVICES?.length) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 bg-[#eee] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#111] rounded-full transition-all duration-500"
            style={{ width: `${(enabledCount / SERVICES?.length) * 100}%` }}
          />
        </div>
      </div>
      <div className="px-5 pb-4 space-y-1.5 mt-2">
        {SERVICES?.map((svc) => (
          <div
            key={svc?.id}
            className={`flex items-center gap-3 p-3 rounded-xl transition-colors cursor-pointer ${
              svc?.enabled ? 'hover:bg-[#fafafa]' : 'opacity-50'
            }`}
            onClick={() => svc?.enabled && toast?.success(`Opening ${svc?.label}...`)}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${svc?.enabled ? 'bg-[#f5f5f5]' : 'bg-[#f5f5f5]'}`}>
              <span className={svc?.enabled ? 'text-[#555]' : 'text-[#ccc]'}>{svc?.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className={`text-xs font-bold truncate ${svc?.enabled ? 'text-[#111]' : 'text-[#bbb]'}`}>{svc?.label}</span>
                {svc?.badge && (
                  <span className="text-xs font-semibold text-[#888] bg-[#f5f5f5] px-1.5 py-0.5 rounded-full flex-shrink-0">{svc?.badge}</span>
                )}
              </div>
              <div className="text-xs text-[#aaa] truncate">{svc?.description}</div>
            </div>
            <div className="flex-shrink-0">
              {svc?.enabled ? (
                <CheckCircle2 size={14} className="text-[#888]" />
              ) : (
                <Lock size={13} className="text-[#ccc]" />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-[#f5f5f5] px-5 py-3">
        <button
          onClick={() => toast?.success('Opening connected products catalog...')}
          className="w-full text-xs font-semibold text-[#555] hover:text-[#111] transition-colors flex items-center justify-center gap-1.5"
        >
          Browse Depar product catalog
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}