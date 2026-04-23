'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowRight, ArrowLeft, Hotel, Home, Calendar, Building } from 'lucide-react';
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

interface AssetFormData {
  assetName: string;
  assetType: string;
  assetCity: string;
  assetAddress: string;
  unitCount: string;
}

const ASSET_TYPES = [
  { id: 'hotel', icon: <Hotel size={18} />, label: 'Hotel / Lodge' },
  { id: 'resort', icon: <Building size={18} />, label: 'Resort / Camp' },
  { id: 'apartment', icon: <Home size={18} />, label: 'Apartment Block' },
  { id: 'event-center', icon: <Calendar size={18} />, label: 'Event Center' },
  { id: 'guesthouse', icon: <Hotel size={18} />, label: 'Guesthouse / B&B' },
  { id: 'commercial', icon: <Building size={18} />, label: 'Commercial Property' },
];

export default function StepAddAsset({ data, updateData, onNext, onBack }: Props) {
  const [selectedType, setSelectedType] = React.useState(data.assetType || '');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssetFormData>({
    defaultValues: {
      assetName: data.assetName,
      assetCity: data.assetCity,
    },
  });

  const onSubmit = (formData: AssetFormData) => {
    updateData({ ...formData, assetType: selectedType });
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f5f5f5] rounded-full px-3 py-1.5 text-xs font-semibold text-[#555] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111]" />
          Step 5 of 9
        </div>
        <h1 className="text-3xl font-bold text-[#111] tracking-tight">Add your first property</h1>
        <p className="mt-2 text-[#888] text-base">You can add more assets after setup. Let&apos;s start with your primary operation.</p>
      </div>

      {/* Asset type picker */}
      <div>
        <label className="block text-sm font-semibold text-[#333] mb-3">Property Type</label>
        <div className="grid grid-cols-3 gap-2.5">
          {ASSET_TYPES.map((type) => (
            <button
              key={`asset-type-${type.id}`}
              type="button"
              onClick={() => setSelectedType(type.id)}
              className={`flex flex-col items-center gap-2 p-3.5 rounded-xl border-2 transition-all duration-150 ${
                selectedType === type.id
                  ? 'border-[#111] bg-[#111] text-white'
                  : 'border-[#eee] bg-white hover:border-[#ddd] text-[#555]'
              }`}
            >
              <span className={selectedType === type.id ? 'text-white' : 'text-[#555]'}>{type.icon}</span>
              <span className={`text-xs font-semibold text-center leading-tight ${selectedType === type.id ? 'text-white' : 'text-[#333]'}`}>
                {type.label}
              </span>
            </button>
          ))}
        </div>
        {!selectedType && <p className="mt-1.5 text-xs text-[#aaa]">Select a property type to continue</p>}
      </div>

      <div className="space-y-5">
        {/* Asset name */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Property Name</label>
          <input
            type="text"
            placeholder="e.g. Kilimanjaro Safari Lodge"
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${errors.assetName ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'}`}
            {...register('assetName', { required: 'Property name is required' })}
          />
          {errors.assetName && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.assetName.message}</p>}
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">City / Town</label>
          <input
            type="text"
            placeholder="e.g. Nairobi, Mombasa, Arusha"
            className={`w-full border rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 ${errors.assetCity ? 'border-red-400' : 'border-[#eee] hover:border-[#ddd]'}`}
            {...register('assetCity', { required: 'City is required' })}
          />
          {errors.assetCity && <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.assetCity.message}</p>}
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Physical Address</label>
          <input
            type="text"
            placeholder="e.g. Karen Road, Karen, Nairobi"
            className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5"
            {...register('assetAddress')}
          />
        </div>

        {/* Unit count */}
        <div>
          <label className="block text-sm font-semibold text-[#333] mb-1.5">Number of Rooms / Units</label>
          <p className="text-xs text-[#888] mb-2">Approximate total — you can configure individual rooms later</p>
          <input
            type="number"
            placeholder="e.g. 48"
            min="1"
            className="w-full border border-[#eee] hover:border-[#ddd] rounded-xl px-4 py-3 text-sm text-[#111] placeholder-[#bbb] outline-none transition-all bg-white focus:border-[#111] focus:ring-2 focus:ring-[#111]/5 font-tabular"
            {...register('unitCount')}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4">
        <button type="button" onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-[#888] hover:text-[#111] transition-colors">
          <ArrowLeft size={16} />
          Back
        </button>
        <button
          type="submit"
          disabled={!selectedType}
          className="bg-[#111] text-white px-8 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#333] active:scale-[0.99] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
        >
          Continue
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}