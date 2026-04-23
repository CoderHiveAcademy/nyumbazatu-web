'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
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

const SHIFT_POLICIES = [
  { id: 'standard', label: 'Standard (8-hour shifts)', description: 'Morning, afternoon, and night shifts with standard handover times' },
  { id: 'flexible', label: 'Flexible Hours', description: 'Staff define own hours within daily windows set by managers' },
  { id: 'custom', label: 'Custom (Set up later)', description: 'Skip this for now and configure shift rules from the HR module' },
];

const LEAVE_POLICIES = [
  { id: 'standard', label: 'Kenya Labour Act Standard', description: '21 days annual leave, 7 days sick leave, 3 months maternity' },
  { id: 'enhanced', label: 'Enhanced Benefits', description: '30 days annual leave, 14 days sick leave, extended maternity/paternity' },
  { id: 'custom', label: 'Custom Policy', description: 'Define your own leave rules after launch' },
];

export default function StepConfiguration({ data, updateData, onNext, onBack }: Props) {
  const [shiftPolicy, setShiftPolicy] = useState(data.shiftPolicy);
  const [leavePolicy, setLeavePolicy] = useState(data.leavePolicy);
  const [checkInTime, setCheckInTime] = useState('14:00');
  const [checkOutTime, setCheckOutTime] = useState('11:00');
  const [currency, setCurrency] = useState('KES');

  const handleContinue = () => {
    updateData({ shiftPolicy, leavePolicy });
    onNext();
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 8 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Initial configuration</h1>
        <p className="mt-2 text-[#888] text-base">Set core operational rules. These can be changed anytime from settings.</p>
      </div>

      {/* Operational defaults */}
      <div>
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-3">Booking Defaults</div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-[#333] mb-1.5">Default Check-in Time</label>
            <input
              type="time"
              value={checkInTime}
              onChange={(e) => setCheckInTime(e.target.value)}
              className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] outline-none transition-all bg-white focus:border-[#111] font-tabular"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#333] mb-1.5">Default Check-out Time</label>
            <input
              type="time"
              value={checkOutTime}
              onChange={(e) => setCheckOutTime(e.target.value)}
              className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] outline-none transition-all bg-white focus:border-[#111] font-tabular"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#333] mb-1.5">Operating Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] outline-none bg-white focus:border-[#111] appearance-none"
            >
              <option value="KES">KES — Kenyan Shilling</option>
              <option value="TZS">TZS — Tanzanian Shilling</option>
              <option value="UGX">UGX — Ugandan Shilling</option>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
            </select>
          </div>
        </div>
      </div>

      {/* Shift policy */}
      <div>
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-3">Staff Shift Policy</div>
        <div className="space-y-2">
          {SHIFT_POLICIES.map((policy) => (
            <button
              key={`shift-${policy.id}`}
              type="button"
              onClick={() => setShiftPolicy(policy.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-150 ${
                shiftPolicy === policy.id ? 'border-[#111] bg-[#111]' : 'border-[#eee] bg-white hover:border-[#ddd]'
              }`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${shiftPolicy === policy.id ? 'border-white' : 'border-[#ddd]'}`}>
                {shiftPolicy === policy.id && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <div>
                <div className={`text-sm font-semibold ${shiftPolicy === policy.id ? 'text-white' : 'text-[#111]'}`}>{policy.label}</div>
                <div className={`text-xs mt-0.5 ${shiftPolicy === policy.id ? 'text-white/70' : 'text-[#888]'}`}>{policy.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Leave policy */}
      <div>
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-3">Leave Policy</div>
        <div className="space-y-2">
          {LEAVE_POLICIES.map((policy) => (
            <button
              key={`leave-${policy.id}`}
              type="button"
              onClick={() => setLeavePolicy(policy.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-150 ${
                leavePolicy === policy.id ? 'border-[#111] bg-[#111]' : 'border-[#eee] bg-white hover:border-[#ddd]'
              }`}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${leavePolicy === policy.id ? 'border-white' : 'border-[#ddd]'}`}>
                {leavePolicy === policy.id && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <div>
                <div className={`text-sm font-semibold ${leavePolicy === policy.id ? 'text-white' : 'text-[#111]'}`}>{policy.label}</div>
                <div className={`text-xs mt-0.5 ${leavePolicy === policy.id ? 'text-white/70' : 'text-[#888]'}`}>{policy.description}</div>
              </div>
            </button>
          ))}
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