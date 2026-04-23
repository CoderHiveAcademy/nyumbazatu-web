'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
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

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 'KES 4,999',
    period: '/month',
    description: 'For small properties getting started',
    assets: '1 asset',
    features: [
      'Up to 30 rooms / units',
      'Bookings & front desk',
      'Housekeeping module',
      'Up to 5 team members',
      'Basic reports',
      'Email support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 'KES 14,999',
    period: '/month',
    description: 'For growing hospitality businesses',
    assets: 'Up to 3 assets',
    recommended: true,
    features: [
      'Up to 150 rooms / units',
      'All Starter features',
      'HR & Payroll (Depar HR)',
      'Events & venue management',
      'Up to 25 team members',
      'Advanced analytics',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large operators and hotel chains',
    assets: 'Unlimited assets',
    features: [
      'Unlimited rooms / units',
      'All Professional features',
      'Full Depar ecosystem (POS, Finance, CRM)',
      'Custom integrations & API',
      'Unlimited team members',
      'Dedicated account manager',
      'SLA & uptime guarantee',
    ],
  },
];

export default function StepBilling({ data, updateData, onNext, onBack }: Props) {
  const [selected, setSelected] = useState(data.plan || 'professional');

  const handleContinue = () => {
    updateData({ plan: selected });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 7 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Choose your plan</h1>
        <p className="mt-2 text-[#888] text-base">Start with a 14-day free trial on any plan. No credit card required.</p>
      </div>

      <div className="space-y-3">
        {PLANS.map((plan) => (
          <button
            key={`plan-${plan.id}`}
            type="button"
            onClick={() => setSelected(plan.id)}
            className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-150 relative ${
              selected === plan.id
                ? 'border-[#111] bg-[#111]'
                : 'border-[#eee] bg-white hover:border-[#ddd]'
            }`}
          >
            {plan.recommended && (
              <div className={`absolute -top-3 left-5 text-xs font-bold px-3 py-1 rounded-full ${selected === plan.id ? 'bg-white text-[#111]' : 'bg-[#111] text-white'}`}>
                Recommended
              </div>
            )}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-base font-bold ${selected === plan.id ? 'text-white' : 'text-[#111]'}`}>{plan.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${selected === plan.id ? 'bg-white/20 text-white' : 'bg-[#f5f5f5] text-[#888]'}`}>{plan.assets}</span>
                </div>
                <div className={`text-xs mt-0.5 ${selected === plan.id ? 'text-white/60' : 'text-[#888]'}`}>{plan.description}</div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">
                  {plan.features.map((feature, fi) => (
                    <div key={`plan-${plan.id}-feature-${fi}`} className="flex items-center gap-1.5">
                      <Check size={11} className={selected === plan.id ? 'text-white/80' : 'text-[#888]'} />
                      <span className={`text-xs ${selected === plan.id ? 'text-white/80' : 'text-[#555]'}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`text-xl font-bold font-tabular ${selected === plan.id ? 'text-white' : 'text-[#111]'}`}>{plan.price}</div>
                <div className={`text-xs ${selected === plan.id ? 'text-white/60' : 'text-[#888]'}`}>{plan.period}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-[#f5f5f5] rounded-2xl p-4 text-center">
        <p className="text-xs text-[#888]">
          14-day free trial on all plans. Cancel anytime. Prices in KES and subject to VAT.
        </p>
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
          Continue with {PLANS.find((p) => p.id === selected)?.name}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}