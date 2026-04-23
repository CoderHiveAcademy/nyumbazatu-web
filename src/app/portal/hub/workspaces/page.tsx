'use client';

import React from 'react';
import Link from 'next/link';
import { Hotel, Building2, Layers, User, ArrowRight } from 'lucide-react';
import { Toaster } from 'sonner';

const WORKSPACES = [
  { id: 'org-savanna', label: 'Savanna Lodges Ltd', sub: 'Organization Console', icon: <Building2 size={20} />, href: '/portal/org/savanna-lodges', type: 'org' },
  { id: 'asset-kili', label: 'Kilimanjaro Safari Lodge', sub: 'Asset Workspace · Arusha', icon: <Hotel size={20} />, href: '/portal/asset/kili-lodge', type: 'asset' },
  { id: 'asset-nbi', label: 'Nairobi City Hotel', sub: 'Asset Workspace · Nairobi', icon: <Hotel size={20} />, href: '/portal/asset/nairobi-hotel', type: 'asset' },
  { id: 'unit-rest', label: 'Savanna Restaurant', sub: 'Operational Unit · Kilimanjaro Lodge', icon: <Layers size={20} />, href: '/portal/unit/savanna-restaurant', type: 'unit' },
  { id: 'me', label: 'My Self-Service', sub: 'Personal workspace', icon: <User size={20} />, href: '/portal/me', type: 'me' },
];

const TYPE_COLORS: Record<string, string> = {
  org: 'bg-[#111] text-white',
  asset: 'bg-[#333] text-white',
  unit: 'bg-[#555] text-white',
  me: 'bg-[#eee] text-[#333]',
};

export default function WorkspaceSelectorPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-8 w-auto mb-8" />
          <h1 className="text-2xl font-bold text-[#111] mb-2">Select Workspace</h1>
          <p className="text-sm text-[#888]">Choose the workspace you want to open.</p>
        </div>

        <div className="space-y-2">
          {WORKSPACES.map((ws) => (
            <Link
              key={ws.id}
              href={ws.href}
              className="flex items-center gap-4 bg-white border border-[#eee] rounded-2xl p-4 hover:border-[#ddd] hover:shadow-card-hover transition-all group"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${TYPE_COLORS[ws.type]}`}>
                {ws.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{ws.label}</div>
                <div className="text-xs text-[#888] mt-0.5">{ws.sub}</div>
              </div>
              <ArrowRight size={15} className="text-[#ccc] group-hover:text-[#111] transition-colors flex-shrink-0" />
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link href="/workspace-hub" className="text-sm text-[#888] hover:text-[#111] transition-colors">
            ← Back to Workspace Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
