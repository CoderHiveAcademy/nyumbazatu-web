'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Building2, Users, Briefcase, ShieldCheck, Clock, Calendar, DollarSign, BarChart2, Bell, Settings, FileText, ChevronDown, ChevronRight, BookOpen, BedDouble, UserCheck, Sparkles, Wrench, CreditCard, CalendarDays, Layers, UserCog, ClipboardList, Package, ShoppingCart, Receipt, Monitor, ArrowLeft, FolderOpen, Mail, Globe } from 'lucide-react';

export type SidebarScope = 'org' | 'asset' | 'unit' | 'me' | 'marketplace';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: string | number;
  children?: SidebarItem[];
}

interface PortalSidebarProps {
  scope: SidebarScope;
  scopeId?: string;
  scopeName?: string;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

function buildOrgItems(companyId: string): SidebarItem[] {
  const base = `/portal/org/${companyId}`;
  return [
    { id: 'org-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} />, href: base },
    { id: 'org-assets', label: 'Assets', icon: <Building2 size={16} />, href: `${base}/assets` },
    { id: 'org-team', label: 'Team', icon: <Users size={16} />, href: `${base}/team` },
    { id: 'org-departments', label: 'Departments', icon: <Briefcase size={16} />, href: `${base}/departments` },
    { id: 'org-access', label: 'Access & Roles', icon: <ShieldCheck size={16} />, href: `${base}/access` },
    { id: 'org-attendance', label: 'Attendance', icon: <Clock size={16} />, href: `${base}/attendance` },
    { id: 'org-leave', label: 'Leave', icon: <Calendar size={16} />, href: `${base}/leave` },
    { id: 'org-payroll', label: 'Payroll', icon: <DollarSign size={16} />, href: `${base}/payroll` },
    { id: 'org-vendors', label: 'Vendors', icon: <Package size={16} />, href: `${base}/vendors` },
    { id: 'org-customers', label: 'Customers', icon: <UserCheck size={16} />, href: `${base}/customers` },
    { id: 'org-billing', label: 'Billing', icon: <CreditCard size={16} />, href: `${base}/billing` },
    { id: 'org-services', label: 'Services', icon: <Sparkles size={16} />, href: `${base}/services` },
    { id: 'org-connected', label: 'Connected Products', icon: <Globe size={16} />, href: `${base}/connected-products` },
    { id: 'org-reports', label: 'Reports', icon: <BarChart2 size={16} />, href: `${base}/reports` },
    { id: 'org-notifications', label: 'Notifications', icon: <Bell size={16} />, href: `${base}/notifications` },
    { id: 'org-audit', label: 'Audit Logs', icon: <FileText size={16} />, href: `${base}/audit-logs` },
    { id: 'org-settings', label: 'Settings', icon: <Settings size={16} />, href: `${base}/settings` },
  ];
}

function buildAssetItems(assetId: string): SidebarItem[] {
  const base = `/portal/asset/${assetId}`;
  return [
    { id: 'asset-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} />, href: base },
    { id: 'asset-frontdesk', label: 'Front Desk', icon: <Monitor size={16} />, href: `${base}/front-desk` },
    { id: 'asset-bookings', label: 'Bookings', icon: <BookOpen size={16} />, href: `${base}/bookings` },
    { id: 'asset-rooms', label: 'Rooms / Units', icon: <BedDouble size={16} />, href: `${base}/rooms` },
    { id: 'asset-guests', label: 'Guests', icon: <UserCheck size={16} />, href: `${base}/guests` },
    { id: 'asset-housekeeping', label: 'Housekeeping', icon: <Sparkles size={16} />, href: `${base}/housekeeping` },
    { id: 'asset-maintenance', label: 'Maintenance', icon: <Wrench size={16} />, href: `${base}/maintenance` },
    { id: 'asset-payments', label: 'Payments', icon: <CreditCard size={16} />, href: `${base}/payments` },
    { id: 'asset-events', label: 'Events', icon: <CalendarDays size={16} />, href: `${base}/events` },
    { id: 'asset-units', label: 'Operational Units', icon: <Layers size={16} />, href: `${base}/units` },
    { id: 'asset-staff', label: 'Staff', icon: <Users size={16} />, href: `${base}/staff` },
    { id: 'asset-shifts', label: 'Shifts', icon: <Clock size={16} />, href: `${base}/shifts` },
    { id: 'asset-attendance', label: 'Attendance', icon: <ClipboardList size={16} />, href: `${base}/attendance` },
    { id: 'asset-leave', label: 'Leave', icon: <Calendar size={16} />, href: `${base}/leave` },
    { id: 'asset-reports', label: 'Reports', icon: <BarChart2 size={16} />, href: `${base}/reports` },
    { id: 'asset-notifications', label: 'Notifications', icon: <Bell size={16} />, href: `${base}/notifications` },
    { id: 'asset-audit', label: 'Audit Logs', icon: <FileText size={16} />, href: `${base}/audit-logs` },
    { id: 'asset-settings', label: 'Settings', icon: <Settings size={16} />, href: `${base}/settings` },
  ];
}

function buildUnitItems(unitId: string, posEnabled = false): SidebarItem[] {
  const base = `/portal/unit/${unitId}`;
  let items: SidebarItem[] = [
    { id: 'unit-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} />, href: base },
    { id: 'unit-staff', label: 'Staff', icon: <Users size={16} />, href: `${base}/staff` },
    { id: 'unit-shifts', label: 'Shifts', icon: <Clock size={16} />, href: `${base}/shifts` },
    { id: 'unit-attendance', label: 'Attendance', icon: <ClipboardList size={16} />, href: `${base}/attendance` },
    { id: 'unit-tasks', label: 'Tasks', icon: <ClipboardList size={16} />, href: `${base}/tasks` },
    { id: 'unit-reports', label: 'Reports', icon: <BarChart2 size={16} />, href: `${base}/reports` },
    { id: 'unit-notifications', label: 'Notifications', icon: <Bell size={16} />, href: `${base}/notifications` },
    { id: 'unit-audit', label: 'Audit Logs', icon: <FileText size={16} />, href: `${base}/audit-logs` },
    { id: 'unit-settings', label: 'Settings', icon: <Settings size={16} />, href: `${base}/settings` },
  ];
  if (posEnabled) {
    items.push({ id: 'unit-pos', label: 'POS', icon: <ShoppingCart size={16} />, href: `${base}/pos` });
  }
  return items;
}

function buildMeItems(): SidebarItem[] {
  return [
    { id: 'me-dashboard', label: 'My Dashboard', icon: <LayoutDashboard size={16} />, href: '/portal/me' },
    { id: 'me-profile', label: 'My Profile', icon: <UserCog size={16} />, href: '/portal/me/profile' },
    { id: 'me-attendance', label: 'My Attendance', icon: <Clock size={16} />, href: '/portal/me/attendance' },
    { id: 'me-leave', label: 'My Leave', icon: <Calendar size={16} />, href: '/portal/me/leave' },
    { id: 'me-payslips', label: 'Payslips', icon: <Receipt size={16} />, href: '/portal/me/payslips' },
    { id: 'me-notifications', label: 'Notifications', icon: <Bell size={16} />, href: '/portal/me/notifications' },
    { id: 'me-documents', label: 'My Documents', icon: <FolderOpen size={16} />, href: '/portal/me/documents' },
    { id: 'me-requests', label: 'My Requests', icon: <Mail size={16} />, href: '/portal/me/requests' },
  ];
}

function SidebarNavItem({ item, collapsed }: { item: SidebarItem; collapsed: boolean }) {
  const pathname = usePathname();
  const isActive = pathname === item.href || (item.href !== '/portal/me' && pathname.startsWith(item.href + '/'));
  const [open, setOpen] = useState(false);

  if (item.children && item.children.length > 0) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
            isActive ? 'bg-[#111] text-white' : 'text-[#555] hover:bg-[#f5f5f5] hover:text-[#111]'
          }`}
        >
          <span className="flex-shrink-0">{item.icon}</span>
          {!collapsed && (
            <>
              <span className="flex-1 text-sm font-medium truncate">{item.label}</span>
              {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
            </>
          )}
        </button>
        {open && !collapsed && (
          <div className="ml-4 mt-1 space-y-0.5 border-l border-[#eee] pl-3">
            {item.children.map((child) => (
              <SidebarNavItem key={child.id} item={child} collapsed={false} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group ${
        isActive ? 'bg-[#111] text-white' : 'text-[#555] hover:bg-[#f5f5f5] hover:text-[#111]'
      }`}
      title={collapsed ? item.label : undefined}
    >
      <span className="flex-shrink-0">{item.icon}</span>
      {!collapsed && (
        <>
          <span className="flex-1 text-sm font-medium truncate">{item.label}</span>
          {item.badge !== undefined && (
            <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white text-[#111]' : 'bg-[#eee] text-[#555]'}`}>
              {item.badge}
            </span>
          )}
        </>
      )}
    </Link>
  );
}

export default function PortalSidebar({ scope, scopeId = 'demo', scopeName, collapsed = false, onToggleCollapse }: PortalSidebarProps) {
  let items: SidebarItem[] = [];
  if (scope === 'org') items = buildOrgItems(scopeId);
  else if (scope === 'asset') items = buildAssetItems(scopeId);
  else if (scope === 'unit') items = buildUnitItems(scopeId, true);
  else if (scope === 'me') items = buildMeItems();

  const scopeLabel = scope === 'org' ? 'Organization' : scope === 'asset' ? 'Asset' : scope === 'unit' ? 'Unit' : 'Self-Service';

  return (
    <aside className={`flex flex-col bg-white border-r border-[#eee] h-screen sticky top-0 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'} flex-shrink-0`}>
      {/* Logo area */}
      <div className={`flex items-center border-b border-[#eee] h-16 ${collapsed ? 'justify-center px-2' : 'px-5 gap-3'}`}>
        <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-6 w-auto flex-shrink-0" />
        {!collapsed && <span className="text-sm font-bold text-[#111] truncate">NyumbaZatu</span>}
      </div>

      {/* Scope label */}
      {!collapsed && (
        <div className="px-5 py-3 border-b border-[#f5f5f5]">
          <div className="text-xs font-semibold text-[#aaa] uppercase tracking-wider">{scopeLabel}</div>
          {scopeName && <div className="text-sm font-bold text-[#111] truncate mt-0.5">{scopeName}</div>}
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 scrollbar-hide">
        {items.map((item) => (
          <SidebarNavItem key={item.id} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Back to hub */}
      <div className={`border-t border-[#eee] p-3 space-y-1`}>
        <Link
          href="/workspace-hub"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#888] hover:bg-[#f5f5f5] hover:text-[#111] transition-colors`}
          title={collapsed ? 'Back to Hub' : undefined}
        >
          <ArrowLeft size={16} className="flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Back to Hub</span>}
        </Link>
      </div>
    </aside>
  );
}
