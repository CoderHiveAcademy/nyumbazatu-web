import React from 'react';
import { Check } from 'lucide-react';
import { WizardData } from './OnboardingWizardScreen';

interface Step {
  id: string;
  label: string;
  description: string;
}

interface Props {
  steps: Step[];
  currentStep: number;
  data: WizardData;
}

export default function OnboardingProgress({ steps, currentStep }: Props) {
  return (
    <div className="hidden lg:flex w-72 xl:w-80 bg-[#fafafa] border-r border-[#eee] flex-col flex-shrink-0">
      {/* Header */}
      <div className="p-8 border-b border-[#eee]">
        <div className="text-xs font-semibold text-[#aaa] uppercase tracking-widest mb-1">Business Setup</div>
        <div className="text-sm font-medium text-[#333]">Complete all steps to launch your workspace</div>
      </div>

      {/* Steps list */}
      <div className="flex-1 p-6 space-y-1 overflow-y-auto">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <div key={`progress-step-${step.id}`} className="relative">
              <div
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-150 ${
                  isActive
                    ? 'bg-[#111] text-white'
                    : isCompleted
                    ? 'bg-white text-[#333] border border-[#eee]'
                    : 'text-[#bbb]'
                }`}
              >
                {/* Step indicator */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-white text-[#111]'
                      : isCompleted
                      ? 'bg-[#111] text-white'
                      : 'bg-[#eee] text-[#aaa]'
                  }`}
                >
                  {isCompleted ? <Check size={13} strokeWidth={2.5} /> : index + 1}
                </div>

                {/* Step info */}
                <div className="min-w-0">
                  <div className={`text-sm font-semibold leading-tight ${isActive ? 'text-white' : isCompleted ? 'text-[#111]' : 'text-[#aaa]'}`}>
                    {step.label}
                  </div>
                  <div className={`text-xs mt-0.5 truncate ${isActive ? 'text-white/70' : isCompleted ? 'text-[#888]' : 'text-[#ccc]'}`}>
                    {step.description}
                  </div>
                </div>

                {/* Completed badge */}
                {isCompleted && (
                  <div className="ml-auto flex-shrink-0">
                    <span className="text-xs font-medium text-[#888]">Done</span>
                  </div>
                )}
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className={`ml-6 w-px h-2 mt-0.5 mb-0.5 ${isFuture ? 'bg-[#eee]' : 'bg-[#ddd]'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-[#eee]">
        <div className="text-xs text-[#aaa] leading-relaxed">
          Your progress is saved automatically. You can return to any step.
        </div>
      </div>
    </div>
  );
}