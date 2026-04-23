'use client';

import React from 'react';
import { ArrowLeft, Loader2, CheckCircle2, Building2, Hotel, Users, ShoppingCart, CreditCard } from 'lucide-react';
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

const PRODUCT_ICONS: Record<string, React.ReactNode> = {
  'hr-payroll': <Users size={16} />,
  'pos': <ShoppingCart size={16} />,
  'finance': <CreditCard size={16} />,
};

export default function StepLaunch({ data, onBack, onComplete, isCompleting }: Props) {
  const summaryItems = [
    { label: 'Company', value: data.companyName || 'Not set', icon: <Building2 size={16} /> },
    { label: 'First Asset', value: data.assetName || 'Not set', icon: <Hotel size={16} /> },
    { label: 'Services', value: `${data.services.length} enabled`, icon: <CheckCircle2 size={16} /> },
    { label: 'Team Members', value: `${data.teamMembers.length} invited`, icon: <Users size={16} /> },
    { label: 'Plan', value: data.plan ? `${data.plan.charAt(0).toUpperCase()}${data.plan.slice(1)}` : 'Not selected', icon: <CreditCard size={16} /> },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-[#111] flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={36} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">You&apos;re ready to launch!</h1>
        <p className="mt-2 text-[#888] text-base max-w-md mx-auto">
          Your NyumbaZatu workspace is configured and ready. Review your setup below, then launch your workspace.
        </p>
      </div>

      {/* Setup summary */}
      <div className="border border-[#eee] rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#f5f5f5] border-b border-[#eee]">
          <span className="text-xs font-semibold text-[#555] uppercase tracking-wider">Setup Summary</span>
        </div>
        <div className="divide-y divide-[#f5f5f5]">
          {summaryItems.map((item) => (
            <div key={`summary-${item.label}`} className="flex items-center gap-3 px-5 py-3.5">
              <div className="w-8 h-8 rounded-lg bg-[#f5f5f5] flex items-center justify-center text-[#555] flex-shrink-0">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-[#888] font-medium">{item.label}</div>
                <div className="text-sm font-semibold text-[#111] truncate">{item.value}</div>
              </div>
              <CheckCircle2 size={16} className="text-[#bbb]" />
            </div>
          ))}
        </div>
      </div>

      {/* Connected products */}
      {data.connectedProducts.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-3">Connected Depar Products</div>
          <div className="flex flex-wrap gap-2">
            {data.connectedProducts.map((product) => (
              <div key={`launch-product-${product}`} className="flex items-center gap-2 bg-[#f5f5f5] border border-[#eee] rounded-xl px-3 py-2">
                <span className="text-[#555]">{PRODUCT_ICONS[product]}</span>
                <span className="text-xs font-semibold text-[#333] capitalize">{product.replace('-', ' ')}</span>
                <CheckCircle2 size={12} className="text-[#888]" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* What happens next */}
      <div className="bg-[#f5f5f5] rounded-2xl p-5 space-y-3">
        <div className="text-sm font-bold text-[#111]">What happens when you launch:</div>
        <div className="space-y-2">
          {[
            'Your organization workspace is created and ready to use',
            'Your first asset workspace is set up and configured',
            'Team invites will be sent to the emails you provided',
            'Your 14-day free trial begins — no charges until day 15',
          ].map((item, i) => (
            <div key={`launch-item-${i}`} className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full bg-[#111] text-white flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                {i + 1}
              </div>
              <span className="text-sm text-[#555] leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4">
        <button type="button" onClick={onBack} disabled={isCompleting} className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#111] transition-colors disabled:opacity-40">
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          onClick={onComplete}
          disabled={isCompleting}
          className="bg-[#111] text-white px-10 py-4 rounded-xl text-sm font-bold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
          style={{ minWidth: '200px', justifyContent: 'center' }}
        >
          {isCompleting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Creating workspace...
            </>
          ) : (
            <>
              Launch My Workspace
              <CheckCircle2 size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}