'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-[#eee] mb-4 font-tabular">404</div>
        <h1 className="text-2xl font-bold text-[#111] mb-3">Page not found</h1>
        <p className="text-sm text-[#888] leading-relaxed mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/" className="flex items-center gap-2 bg-[#111] text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-[#333] transition-colors">
            <ArrowLeft size={14} /> Go Home
          </Link>
          <Link href="/workspace-hub" className="text-sm font-semibold text-[#555] bg-white border border-[#eee] px-5 py-3 rounded-xl hover:border-[#ddd] transition-colors">
            Workspace Hub
          </Link>
        </div>
      </div>
    </div>
  );
}