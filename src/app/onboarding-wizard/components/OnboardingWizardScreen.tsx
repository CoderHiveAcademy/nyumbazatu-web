'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import OnboardingProgress from './OnboardingProgress';
import StepWelcome from './steps/StepWelcome';
import StepCompany from './steps/StepCompany';
import StepVerification from './steps/StepVerification';
import StepBusinessModel from './steps/StepBusinessModel';
import StepAddAsset from './steps/StepAddAsset';
import StepTeam from './steps/StepTeam';
import StepBilling from './steps/StepBilling';
import StepConfiguration from './steps/StepConfiguration';
import StepLaunch from './steps/StepLaunch';

export type Intent = 'hospitality' | 'rental' | 'events' | 'mixed' | 'marketplace' | null;

export interface WizardData {
  intent: Intent;
  companyName: string;
  companyType: string;
  country: string;
  taxId: string;
  verificationMethod: string;
  services: string[];
  connectedProducts: string[];
  assetName: string;
  assetType: string;
  assetCity: string;
  teamMembers: Array<{ email: string; role: string }>;
  plan: string;
  shiftPolicy: string;
  leavePolicy: string;
}

const STEPS = [
  { id: 'welcome', label: 'Welcome', description: 'Choose your intent' },
  { id: 'company', label: 'Company', description: 'Organization details' },
  { id: 'verification', label: 'Verification', description: 'Verify your business' },
  { id: 'business-model', label: 'Services', description: 'Business model & services' },
  { id: 'add-asset', label: 'First Asset', description: 'Add your first property' },
  { id: 'team', label: 'Team', description: 'Invite your team' },
  { id: 'billing', label: 'Billing', description: 'Plans & payment' },
  { id: 'configuration', label: 'Configure', description: 'Initial settings' },
  { id: 'launch', label: 'Launch', description: 'Go to workspace' },
];

const defaultData: WizardData = {
  intent: null,
  companyName: '',
  companyType: '',
  country: 'Kenya',
  taxId: '',
  verificationMethod: '',
  services: [],
  connectedProducts: [],
  assetName: '',
  assetType: '',
  assetCity: '',
  teamMembers: [],
  plan: '',
  shiftPolicy: 'standard',
  leavePolicy: 'standard',
};

export default function OnboardingWizardScreen() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<WizardData>(defaultData);
  const [isCompleting, setIsCompleting] = useState(false);

  const updateData = (patch: Partial<WizardData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  const goNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Backend integration point: POST /api/onboarding/complete
  const handleComplete = async () => {
    setIsCompleting(true);
    await new Promise((r) => setTimeout(r, 1800));
    toast.success('Workspace created! Launching your hub...');
    setTimeout(() => router.push('/workspace-hub'), 1000);
  };

  const stepProps = { data, updateData, onNext: goNext, onBack: goBack, isFirst: currentStep === 0, isLast: currentStep === STEPS.length - 1, onComplete: handleComplete, isCompleting };

  const renderStep = () => {
    switch (currentStep) {
      case 0: return <StepWelcome {...stepProps} />;
      case 1: return <StepCompany {...stepProps} />;
      case 2: return <StepVerification {...stepProps} />;
      case 3: return <StepBusinessModel {...stepProps} />;
      case 4: return <StepAddAsset {...stepProps} />;
      case 5: return <StepTeam {...stepProps} />;
      case 6: return <StepBilling {...stepProps} />;
      case 7: return <StepConfiguration {...stepProps} />;
      case 8: return <StepLaunch {...stepProps} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans flex">
      {/* Left progress panel */}
      <OnboardingProgress steps={STEPS} currentStep={currentStep} data={data} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <div className="border-b border-[#eee] px-8 py-4 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <img
              src="/assets/images/logo-black-1776758717895.png"
              alt="NyumbaZatu logo"
              className="h-7 w-auto"
            />
            <span className="text-sm font-bold text-[#111]">NyumbaZatu</span>
            <span className="text-[#eee]">·</span>
            <span className="text-xs text-[#888] font-medium">Setup Wizard</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#aaa]">Step {currentStep + 1} of {STEPS.length}</span>
            <div className="w-24 h-1.5 bg-[#eee] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#111] rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Step content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-8 py-10 animate-slide-up">
            {renderStep()}
          </div>
        </div>
      </div>
    </div>
  );
}