'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Shield, FileText, CreditCard, CheckCircle2 } from 'lucide-react';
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

const VERIFICATION_METHODS = [
  {
    id: 'business-cert',
    icon: <FileText size={20} />,
    label: 'Business Certificate',
    description: 'Upload your Certificate of Incorporation or Business Registration',
    time: '1–2 business days',
  },
  {
    id: 'national-id',
    icon: <CreditCard size={20} />,
    label: 'National ID / Passport',
    description: 'Verify with a government-issued identity document',
    time: '2–4 hours',
  },
  {
    id: 'skip',
    icon: <Shield size={20} />,
    label: 'Skip for Now',
    description: 'Continue setup and verify later. Some features may be limited.',
    time: 'Unlimited — do later',
  },
];

export default function StepVerification({ data, updateData, onNext, onBack }: Props) {
  const [selected, setSelected] = useState(data.verificationMethod || '');

  const handleContinue = () => {
    updateData({ verificationMethod: selected });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 3 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Verify your business</h1>
        <p className="mt-2 text-[#888] text-base leading-relaxed">
          Verification builds trust with guests and enables full platform capabilities including payroll and billing.
        </p>
      </div>

      {/* Verification benefits */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Verified Badge', desc: 'Appear as a trusted operator on marketplace' },
          { label: 'Full Payroll', desc: 'Unlock payroll processing for your team' },
          { label: 'Priority Support', desc: 'Access dedicated onboarding assistance' },
        ].map((benefit) => (
          <div key={`benefit-${benefit.label}`} className="bg-[#f5f5f5] rounded-xl p-3 text-center">
            <CheckCircle2 size={16} className="text-[#111] mx-auto mb-2" />
            <div className="text-xs font-bold text-[#111]">{benefit.label}</div>
            <div className="text-xs text-[#888] mt-0.5 leading-tight">{benefit.desc}</div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {VERIFICATION_METHODS.map((method) => (
          <button
            key={`verify-${method.id}`}
            type="button"
            onClick={() => setSelected(method.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-150 ${
              selected === method.id
                ? 'border-[#111] bg-[#111] text-white'
                : 'border-[#eee] bg-white hover:border-[#ddd]'
            }`}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${selected === method.id ? 'bg-white/20' : 'bg-[#f5f5f5]'}`}>
              <span className={selected === method.id ? 'text-white' : 'text-[#555]'}>{method.icon}</span>
            </div>
            <div className="flex-1">
              <div className={`text-sm font-bold ${selected === method.id ? 'text-white' : 'text-[#111]'}`}>{method.label}</div>
              <div className={`text-xs mt-0.5 ${selected === method.id ? 'text-white/70' : 'text-[#888]'}`}>{method.description}</div>
              <div className={`text-xs mt-1 font-semibold ${selected === method.id ? 'text-white/60' : 'text-[#aaa]'}`}>
                ⏱ {method.time}
              </div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selected === method.id ? 'border-white bg-white' : 'border-[#ddd]'}`}>
              {selected === method.id && <div className="w-2.5 h-2.5 rounded-full bg-[#111]" />}
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4">
        <button type="button" onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#111] transition-colors">
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          onClick={handleContinue}
          disabled={!selected}
          className="bg-[#111] text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}