'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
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

interface CompanyFormData {
  companyName: string;
  companyType: string;
  country: string;
  taxId: string;
}

const COMPANY_TYPES = [
  { value: 'sole-proprietor', label: 'Sole Proprietor' },
  { value: 'limited-company', label: 'Limited Company' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'ngo', label: 'NGO / Non-Profit' },
  { value: 'cooperative', label: 'Cooperative' },
];

const COUNTRIES = [
  'Kenya', 'Tanzania', 'Uganda', 'Rwanda', 'Ethiopia', 'Nigeria', 'South Africa', 'Ghana',
];

export default function StepCompany({ data, updateData, onNext, onBack }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormData>({
    defaultValues: {
      companyName: data.companyName,
      companyType: data.companyType,
      country: data.country,
      taxId: data.taxId,
    },
  });

  const onSubmit = (formData: CompanyFormData) => {
    updateData(formData);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 2 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Tell us about your company</h1>
        <p className="mt-2 text-[#888] text-base">This information will be used for your organization profile and billing.</p>
      </div>

      <div className="space-y-5">
        {/* Company name */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Legal Company Name</label>
          <p className="text-xs text-[#888] mb-2">Use the exact name as registered with the relevant authority</p>
          <input
            type="text"
            placeholder="e.g. Savanna Lodges Limited"
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${errors.companyName ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'}`}
            {...register('companyName', { required: 'Company name is required' })}
          />
          {errors.companyName && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.companyName.message}</p>}
        </div>

        {/* Company type */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Business Structure</label>
          <select
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 appearance-none ${errors.companyType ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'}`}
            {...register('companyType', { required: 'Select a business structure' })}
          >
            <option value="">Select business structure...</option>
            {COMPANY_TYPES.map((t) => (
              <option key={`company-type-${t.value}`} value={t.value}>{t.label}</option>
            ))}
          </select>
          {errors.companyType && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.companyType.message}</p>}
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Country of Operation</label>
          <select
            className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 appearance-none"
            {...register('country')}
          >
            {COUNTRIES.map((c) => (
              <option key={`country-${c}`} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Tax ID */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">KRA PIN / Tax ID</label>
          <p className="text-xs text-[#888] mb-2">Required for invoicing and payroll. You can add this later.</p>
          <input
            type="text"
            placeholder="e.g. P051234567X"
            className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 font-mono tracking-wider"
            {...register('taxId')}
          />
        </div>

        {/* Info box */}
        <div className="bg-[#f5f5f5] rounded-2xl p-4 flex gap-3">
          <div className="w-1 rounded-full bg-[#111] flex-shrink-0 self-stretch" />
          <div>
            <div className="text-xs font-semibold text-[#333] mb-1">Why do we need this?</div>
            <p className="text-xs text-[#888] leading-relaxed">
              Your company details are used to generate compliant invoices, run payroll, and manage tax obligations. This data is encrypted and never shared without your consent.
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#111] transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          type="submit"
          className="bg-[#111] text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 flex items-center gap-2"
        >
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}