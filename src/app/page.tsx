'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Hotel, Users, BarChart2, Sparkles, Globe, CheckCircle2 } from 'lucide-react';
import { Toaster } from 'sonner';

const FEATURES = [
  { icon: <Hotel size={22} />, title: 'Property Management', desc: 'Manage hotels, lodges, resorts, and apartments from one platform.' },
  { icon: <Users size={22} />, title: 'HR & Payroll', desc: 'Full HR suite with attendance, leave, and payroll built in.' },
  { icon: <BarChart2 size={22} />, title: 'Analytics & Reports', desc: 'Real-time occupancy, revenue, and operational insights.' },
  { icon: <Sparkles size={22} />, title: 'Housekeeping & Maintenance', desc: 'Automated task queues and issue tracking for operations.' },
  { icon: <Globe size={22} />, title: 'Marketplace', desc: 'List your properties and reach guests directly.' },
  { icon: <Building2 size={22} />, title: 'Multi-Asset Support', desc: 'Manage multiple properties under one organization.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Toaster position="bottom-right" richColors />
      {/* Navbar */}
      <nav className="border-b border-[#eee] sticky top-0 z-50 bg-white">
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-7 w-auto" />
            <span className="text-sm font-bold text-[#111]">NyumbaZatu</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/marketplace" className="text-sm text-[#555] hover:text-[#111] transition-colors font-medium">Marketplace</Link>
            <Link href="#features" className="text-sm text-[#555] hover:text-[#111] transition-colors font-medium">Features</Link>
            <Link href="#pricing" className="text-sm text-[#555] hover:text-[#111] transition-colors font-medium">Pricing</Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/sign-in-register" className="text-sm font-semibold text-[#555] hover:text-[#111] transition-colors px-4 py-2">Sign In</Link>
            <Link href="/onboarding-wizard" className="bg-[#111] text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-[#333] transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>
      {/* Hero */}
      <section className="max-w-screen-xl mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-[#f5f5f5] text-[#555] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <CheckCircle2 size={12} /> The business operating system for property & hospitality
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-[#111] leading-tight mb-6">
            Run your entire property business from one platform
          </h1>
          <p className="text-lg text-[#555] leading-relaxed mb-8 max-w-2xl">
            NyumbaZatu brings together property management, HR, payroll, housekeeping, maintenance, and marketplace — all in one intelligent workspace.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <Link href="/onboarding-wizard" className="flex items-center gap-2 bg-[#111] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[#333] transition-colors">
              Start for free <ArrowRight size={16} />
            </Link>
            <Link href="/marketplace" className="flex items-center gap-2 text-[#555] font-semibold px-6 py-3.5 rounded-xl border border-[#eee] hover:border-[#ddd] hover:text-[#111] transition-colors">
              Browse marketplace
            </Link>
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="bg-[#f5f5f5] py-20">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#111] mb-3">Everything your business needs</h2>
            <p className="text-[#888]">One platform, multiple capabilities — built for property and hospitality operators.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES?.map((f) => (
              <div key={f?.title} className="bg-white border border-[#eee] rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555] mb-4">{f?.icon}</div>
                <div className="text-base font-bold text-[#111] mb-2">{f?.title}</div>
                <div className="text-sm text-[#888] leading-relaxed">{f?.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="max-w-screen-xl mx-auto px-6 py-20">
        <div className="bg-[#111] rounded-3xl p-10 lg:p-16 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Ready to transform your operations?</h2>
          <p className="text-[#888] mb-8 max-w-xl mx-auto">Join hundreds of property operators across East Africa using NyumbaZatu to run smarter businesses.</p>
          <Link href="/onboarding-wizard" className="inline-flex items-center gap-2 bg-white text-[#111] font-bold px-8 py-4 rounded-xl hover:bg-[#f5f5f5] transition-colors">
            Get started today <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-[#eee] py-8">
        <div className="max-w-screen-xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2.5">
            <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-6 w-auto" />
            <span className="text-sm font-bold text-[#111]">NyumbaZatu</span>
          </div>
          <div className="text-xs text-[#aaa]">© 2025 NyumbaZatu. Part of the Depar ecosystem.</div>
          <div className="flex items-center gap-4">
            <Link href="/marketplace" className="text-xs text-[#888] hover:text-[#111] transition-colors">Marketplace</Link>
            <Link href="/sign-in-register" className="text-xs text-[#888] hover:text-[#111] transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}