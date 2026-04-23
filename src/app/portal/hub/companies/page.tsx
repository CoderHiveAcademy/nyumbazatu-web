'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Toaster } from 'sonner';

const COMPANIES = [
  { id: 'savanna-lodges', name: 'Savanna Lodges Ltd', type: 'Hospitality', assets: 3, verified: true, plan: 'Pro' },
  { id: 'nairobi-rentals', name: 'Nairobi Rentals Co.', type: 'Rental', assets: 1, verified: false, plan: 'Starter' },
];

export default function CompanySelectorPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-8 w-auto mb-8" />
          <h1 className="text-2xl font-bold text-[#111] mb-2">Choose a Company</h1>
          <p className="text-sm text-[#888]">Select the company workspace you want to enter.</p>
        </div>

        <div className="space-y-3 mb-6">
          {COMPANIES?.map((c) => (
            <Link
              key={c?.id}
              href={`/portal/org/${c?.id}`}
              className="flex items-center gap-4 bg-white border border-[#eee] rounded-2xl p-5 hover:border-[#ddd] hover:shadow-card-hover transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#111] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                {c?.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-[#111]">{c?.name}</span>
                  {c?.verified && <CheckCircle2 size={14} className="text-[#555]" />}
                </div>
                <div className="text-sm text-[#888] mt-0.5">{c?.type} · {c?.assets} assets · {c?.plan}</div>
              </div>
              <ArrowRight size={16} className="text-[#ccc] group-hover:text-[#111] transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>

        <button
          onClick={() => toast?.success('Starting company setup...')}
          className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-[#ddd] rounded-2xl py-4 text-sm font-semibold text-[#888] hover:border-[#aaa] hover:text-[#555] transition-all"
        >
          <Plus size={16} />
          Add another company
        </button>

        <div className="mt-8 text-center">
          <Link href="/workspace-hub" className="text-sm text-[#888] hover:text-[#111] transition-colors">
            ← Back to Workspace Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
