'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-[#eee] flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={28} className="text-[#888]" />
        </div>
        <h1 className="text-2xl font-bold text-[#111] mb-3">Something went wrong</h1>
        <p className="text-sm text-[#888] leading-relaxed mb-8">
          An unexpected error occurred. Our team has been notified. Please try again or return to the hub.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => window.location?.reload()}
            className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#333] transition-colors"
          >
            <RefreshCw size={14} /> Try Again
          </button>
          <Link href="/workspace-hub" className="text-sm font-semibold text-[#555] bg-white border border-[#eee] px-5 py-3 rounded-xl hover:border-[#ddd] transition-colors">
            Back to Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
