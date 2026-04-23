'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Users, CreditCard, ShoppingCart, BarChart3 } from 'lucide-react';
import { WizardData } from '../OnboardingWizardScreen';

interface Props {
  data: WizardData;
  updateData: (patch: Partial<WizardData>) => void;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
  onComplete: () => void;
  isCompleting: boolean;
}

const NATIVE_SERVICES = [
  { id: 'bookings', label: 'Bookings & Reservations', description: 'Online and walk-in booking management', required: true },
  { id: 'housekeeping', label: 'Housekeeping', description: 'Room cleaning queues and assignments' },
  { id: 'maintenance', label: 'Maintenance', description: 'Issue tracking and work orders' },
  { id: 'events', label: 'Events & Venues', description: 'Event booking and venue management' },
  { id: 'marketplace', label: 'Marketplace Listing', description: 'List your property on the NyumbaZatu marketplace' },
];

const CONNECTED_PRODUCTS = [
  {
    id: 'hr-payroll',
    icon: <Users size={18} />,
    label: 'HR & Payroll',
    description: 'Staff management, attendance, leave, and payroll processing',
    badge: 'Depar HR',
  },
  {
    id: 'pos',
    icon: <ShoppingCart size={18} />,
    label: 'Point of Sale (POS)',
    description: 'Sales at restaurants, bars, and retail points within your property',
    badge: 'Depar POS',
  },
  {
    id: 'finance',
    icon: <CreditCard size={18} />,
    label: 'Finance & Accounting',
    description: 'Revenue tracking, payouts, invoices, and financial reports',
    badge: 'Depar Finance',
  },
  {
    id: 'crm',
    icon: <BarChart3 size={18} />,
    label: 'CRM & Guest Relations',
    description: 'Guest profiles, loyalty, communication, and relationship management',
    badge: 'Depar CRM',
  },
];

export default function StepBusinessModel({ data, updateData, onNext, onBack }: Props) {
  const [services, setServices] = useState<string[]>(data.services.length ? data.services : ['bookings']);
  const [connected, setConnected] = useState<string[]>(data.connectedProducts);

  const toggleService = (id: string) => {
    if (id === 'bookings') return;
    setServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleConnected = (id: string) => {
    setConnected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    updateData({ services, connectedProducts: connected });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 4 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Choose your services</h1>
        <p className="mt-2 text-[#888] text-base">Select the capabilities you need. You can enable or disable services anytime.</p>
      </div>

      {/* Native services */}
      <div>
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-3">Core NyumbaZatu Services</div>
        <div className="space-y-2">
          {NATIVE_SERVICES.map((svc) => {
            const isSelected = services.includes(svc.id);
            return (
              <button
                key={`service-${svc.id}`}
                type="button"
                onClick={() => toggleService(svc.id)}
                className={`w-full flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-150 text-left ${
                  isSelected ? 'border-[#111] bg-[#111]' : 'border-[#eee] bg-white hover:border-[#ddd]'
                }`}
              >
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${isSelected ? 'border-white bg-white' : 'border-[#ddd]'}`}>
                  {isSelected && <div className="w-2 h-2 rounded-sm bg-[#111]" />}
                </div>
                <div className="flex-1">
                  <div className={`text-sm font-semibold flex items-center gap-2 ${isSelected ? 'text-white' : 'text-[#111]'}`}>
                    {svc.label}
                    {svc.required && (
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-[#eee] text-[#888]'}`}>
                        Required
                      </span>
                    )}
                  </div>
                  <div className={`text-xs mt-0.5 ${isSelected ? 'text-white/70' : 'text-[#888]'}`}>{svc.description}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Connected Depar products */}
      <div>
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-1">Connected Depar Products</div>
        <p className="text-xs text-[#888] mb-3">These are separate Depar products that integrate natively with NyumbaZatu.</p>
        <div className="grid grid-cols-2 gap-2.5">
          {CONNECTED_PRODUCTS.map((product) => {
            const isSelected = connected.includes(product.id);
            return (
              <button
                key={`connected-${product.id}`}
                type="button"
                onClick={() => toggleConnected(product.id)}
                className={`flex flex-col gap-2 p-4 rounded-xl border-2 text-left transition-all duration-150 ${
                  isSelected ? 'border-[#111] bg-[#111]' : 'border-[#eee] bg-white hover:border-[#ddd]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${isSelected ? 'bg-white/20' : 'bg-[#f5f5f5]'}`}>
                    <span className={isSelected ? 'text-white' : 'text-[#555]'}>{product.icon}</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-[#f5f5f5] text-[#888]'}`}>
                    {product.badge}
                  </span>
                </div>
                <div>
                  <div className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-[#111]'}`}>{product.label}</div>
                  <div className={`text-xs mt-0.5 leading-tight ${isSelected ? 'text-white/70' : 'text-[#888]'}`}>{product.description}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4">
        <button type="button" onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#111] transition-colors">
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          onClick={handleContinue}
          className="bg-[#111] text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 flex items-center gap-2"
        >
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}