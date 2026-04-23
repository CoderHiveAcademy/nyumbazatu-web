'use client';

import React from 'react';
import { Clock, Hotel, Building2, Store, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const RECENT_WORKSPACES = [
  {
    id: 'recent-001',
    name: 'Kilimanjaro Safari Lodge',
    type: 'Asset Workspace',
    scope: 'asset',
    icon: <Hotel size={16} />,
    lastVisited: '2 hours ago',
    badge: '3 alerts',
    badgeVariant: 'alert',
  },
  {
    id: 'recent-002',
    name: 'Savanna Lodges Ltd',
    type: 'Organization Console',
    scope: 'org',
    icon: <Building2 size={16} />,
    lastVisited: 'Yesterday',
    badge: 'Payroll due',
    badgeVariant: 'warning',
  },
  {
    id: 'recent-003',
    name: 'Serengeti Restaurant',
    type: 'Unit Workspace',
    scope: 'unit',
    icon: <Store size={16} />,
    lastVisited: 'Yesterday',
    badge: 'POS active',
    badgeVariant: 'info',
  },
  {
    id: 'recent-004',
    name: 'Nairobi City Hotel',
    type: 'Asset Workspace',
    scope: 'asset',
    icon: <Hotel size={16} />,
    lastVisited: '3 days ago',
    badge: null,
    badgeVariant: null,
  },
];

const BADGE_STYLES: Record<string, string> = {
  alert: 'bg-[#111] text-white',
  warning: 'bg-[#333] text-white',
  info: 'bg-[#f5f5f5] text-[#555]',
};

export default function RecentWorkspacesRail() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock size={15} className="text-[#888]" />
          <span className="text-sm font-bold text-[#333]">Recent Workspaces</span>
        </div>
        <button className="text-xs font-semibold text-[#888] hover:text-[#111] transition-colors flex items-center gap-1">
          View all
          <ArrowRight size={12} />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {RECENT_WORKSPACES.map((ws) => (
          <button
            key={ws.id}
            onClick={() => toast.success(`Opening ${ws.name}...`)}
            className="bg-white border border-[#eee] rounded-2xl p-4 text-left hover:border-[#ddd] hover:shadow-card-hover transition-all duration-200 group active:scale-[0.99]"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#f5f5f5] flex items-center justify-center text-[#555] group-hover:bg-[#eee] transition-colors">
                {ws.icon}
              </div>
              {ws.badge && (
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${BADGE_STYLES[ws.badgeVariant || 'info']}`}>
                  {ws.badge}
                </span>
              )}
            </div>
            <div className="text-sm font-bold text-[#111] leading-tight truncate">{ws.name}</div>
            <div className="text-xs text-[#888] mt-0.5">{ws.type}</div>
            <div className="text-xs text-[#bbb] mt-2 flex items-center gap-1">
              <Clock size={10} />
              {ws.lastVisited}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}