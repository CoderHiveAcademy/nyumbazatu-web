'use client';

import React from 'react';
import { Hotel, Home, Calendar, Store, Compass, ArrowRight } from 'lucide-react';
import { WizardData, Intent } from '../OnboardingWizardScreen';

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

const INTENTS: Array<{ id: Intent; icon: React.ReactNode; label: string; description: string; tag?: string }> = [
  {
    id: 'hospitality',
    icon: <Hotel size={22} />,
    label: 'Hotel, Lodge, or Resort',
    description: 'Manage bookings, front desk, rooms, housekeeping, and guest experience',
    tag: 'Most popular',
  },
  {
    id: 'rental',
    icon: <Home size={22} />,
    label: 'Rental Properties',
    description: 'Handle tenants, lease agreements, rent collection, and property maintenance',
  },
  {
    id: 'events',
    icon: <Calendar size={22} />,
    label: 'Event Center or Venue',
    description: 'Manage event bookings, venue setup, vendors, and event operations',
  },
  {
    id: 'mixed',
    icon: <Store size={22} />,
    label: 'Multi-Service Business',
    description: 'Run multiple property types or services under one organization',
  },
  {
    id: 'marketplace',
    icon: <Compass size={22} />,
    label: 'Browse Marketplace Only',
    description: 'Discover and book properties without setting up a business account',
  },
];

export default function StepWelcome({ data, updateData, onNext }: Props) {
  const handleSelect = (intent: Intent) => {
    updateData({ intent });
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 1 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">What brings you to NyumbaZatu?</h1>
        <p className="mt-2 text-[#888] text-base leading-relaxed">
          We&apos;ll tailor your setup experience based on your business type. You can always add more services later.
        </p>
      </div>

      <div className="space-y-3">
        {INTENTS.map((intent) => (
          <button
            key={`intent-${intent.id}`}
            type="button"
            onClick={() => handleSelect(intent.id)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-150 group ${
              data.intent === intent.id
                ? 'border-[#111] bg-[#111] text-white'
                : 'border-[#eee] bg-white hover:border-[#ddd] hover:bg-[#fafafa]'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                data.intent === intent.id ? 'bg-white/20' : 'bg-[#f5f5f5] group-hover:bg-[#eee]'
              }`}
            >
              <span className={data.intent === intent.id ? 'text-white' : 'text-[#555]'}>
                {intent.icon}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-sm font-bold ${data.intent === intent.id ? 'text-white' : 'text-[#111]'}`}>
                  {intent.label}
                </span>
                {intent.tag && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    data.intent === intent.id ? 'bg-white/20 text-white' : 'bg-[#eee] text-[#555]'
                  }`}>
                    {intent.tag}
                  </span>
                )}
              </div>
              <p className={`text-xs mt-0.5 leading-relaxed ${data.intent === intent.id ? 'text-white/70' : 'text-[#888]'}`}>
                {intent.description}
              </p>
            </div>
            <div className={`flex-shrink-0 transition-all ${data.intent === intent.id ? 'text-white' : 'text-[#ddd] group-hover:text-[#aaa]'}`}>
              <ArrowRight size={18} />
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={onNext}
          disabled={!data.intent}
          className="bg-[#111] text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}