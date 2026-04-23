'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldOff, ArrowLeft } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-[#eee] flex items-center justify-center mx-auto mb-6">
          <ShieldOff size={28} className="text-[#888]" />
        </div>
        <h1 className="text-2xl font-bold text-[#111] mb-3">Access Denied</h1>
        <p className="text-sm text-[#888] leading-relaxed mb-8">
          You don't have permission to access this page. Contact your organization admin if you believe this is an error.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/workspace-hub" className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#333] transition-colors">
            <ArrowLeft size={14} /> Back to Hub
          </Link>
          <Link href="/sign-in-register" className="text-sm font-semibold text-[#555] bg-white border border-[#eee] px-5 py-3 rounded-xl hover:border-[#ddd] transition-colors">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
