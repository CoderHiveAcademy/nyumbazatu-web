import React from 'react';

const stats = [
  { label: 'Properties Managed', value: '2,400+' },
  { label: 'Bookings Processed', value: '180K+' },
  { label: 'Countries Active', value: '12' },
];

export default function BrandPanel() {
  return (
    <div className="hidden lg:flex lg:w-[480px] xl:w-[560px] 2xl:w-[640px] bg-[#111111] flex-col justify-between p-12 xl:p-16 relative overflow-hidden flex-shrink-0">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
        backgroundSize: '20px 20px',
      }} />
      {/* Top: Logo */}
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <img
            src="/assets/images/logo-black-1776758717895.png"
            alt="NyumbaZatu logo"
            className="h-10 w-auto brightness-0 invert"
          />
          <span className="text-white text-xl font-bold tracking-tight">NyumbaZatu</span>
        </div>
        <div className="mt-2">
          <span className="text-[#888] text-xs font-medium tracking-widest uppercase">by Depar</span>
        </div>
      </div>
      {/* Middle: Hero copy */}
      <div className="relative z-10 space-y-6">
        <div>
          <h1 className="text-white text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
            One platform.<br />Every property.
          </h1>
          <p className="mt-4 text-[#888] text-base leading-relaxed max-w-sm">
            Manage hotels, lodges, event centers, and rental portfolios from a single intelligent workspace. Connect your team, guests, and operations seamlessly.
          </p>
        </div>

        {/* Feature list */}
        <div className="space-y-3">
          {[
            'Multi-property organization management',
            'Real-time bookings and front desk',
            'Connected HR, Payroll, and POS',
            'Guest and tenant self-service portals',
          ]?.map((item, i) => (
            <div key={`feature-${i}`} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
              <span className="text-[#ccc] text-sm">{item}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#333]">
          {stats?.map((stat) => (
            <div key={`stat-${stat?.label}`}>
              <div className="text-white text-xl font-bold font-tabular">{stat?.value}</div>
              <div className="text-[#666] text-xs mt-0.5 leading-tight">{stat?.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom: Testimonial */}
      <div className="relative z-10 border border-[#2a2a2a] rounded-2xl p-5 bg-[#1a1a1a]">
        <p className="text-[#aaa] text-sm leading-relaxed italic">
          "NyumbaZatu transformed how we manage our 3 lodges. Bookings, staff, and housekeeping all in one place — finally."
        </p>
        <div className="flex items-center gap-3 mt-4">
          <div className="w-8 h-8 rounded-full bg-[#333] flex items-center justify-center text-white text-xs font-bold">
            AM
          </div>
          <div>
            <div className="text-white text-sm font-semibold">Amara Mwangi</div>
            <div className="text-[#666] text-xs">Operations Director, Savanna Lodges</div>
          </div>
        </div>
      </div>
    </div>
  );
}