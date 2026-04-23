'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, Hotel, Building2, Layers, ArrowRight } from 'lucide-react';
import { Toaster } from 'sonner';

const RECENT = [
  { id: 'r1', label: 'Kilimanjaro Safari Lodge', sub: 'Asset Workspace', href: '/portal/asset/kili-lodge', time: '2 hours ago', icon: <Hotel size={16} /> },
  { id: 'r2', label: 'Savanna Lodges Ltd', sub: 'Organization Console', href: '/portal/org/savanna-lodges', time: 'Yesterday', icon: <Building2 size={16} /> },
  { id: 'r3', label: 'Nairobi City Hotel', sub: 'Asset Workspace', href: '/portal/asset/nairobi-hotel', time: '2 days ago', icon: <Hotel size={16} /> },
  { id: 'r4', label: 'Savanna Restaurant', sub: 'Operational Unit', href: '/portal/unit/savanna-restaurant', time: '3 days ago', icon: <Layers size={16} /> },
];

export default function RecentWorkspacesPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-10">
          <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-8 w-auto mb-8" />
          <h1 className="text-2xl font-bold text-[#111] mb-2">Recent Workspaces</h1>
          <p className="text-sm text-[#888]">Jump back into where you left off.</p>
        </div>

        <div className="space-y-2">
          {RECENT?.map((ws) => (
            <Link
              key={ws?.id}
              href={ws?.href}
              className="flex items-center gap-4 bg-white border border-[#eee] rounded-2xl p-4 hover:border-[#ddd] hover:shadow-card-hover transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#f5f5f5] flex items-center justify-center flex-shrink-0 text-[#555]">
                {ws?.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#111]">{ws?.label}</div>
                <div className="text-xs text-[#888] mt-0.5">{ws?.sub}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="flex items-center gap-1 text-xs text-[#aaa]">
                  <Clock size={11} />
                  {ws?.time}
                </div>
                <ArrowRight size={14} className="text-[#ccc] group-hover:text-[#111] transition-colors" />
              </div>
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
