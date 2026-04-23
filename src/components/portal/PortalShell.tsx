'use client';

import React, { useState } from 'react';
import PortalSidebar, { SidebarScope } from './PortalSidebar';
import PortalNavBar from './PortalNavBar';

interface PortalShellProps {
  scope: SidebarScope;
  scopeId?: string;
  scopeName?: string;
  contextLabel?: string;
  contextSub?: string;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
}

export default function PortalShell({
  scope,
  scopeId,
  scopeName,
  contextLabel,
  contextSub,
  backHref,
  backLabel,
  children,
}: PortalShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-[#f5f5f5] font-sans overflow-hidden">
      <PortalSidebar
        scope={scope}
        scopeId={scopeId}
        scopeName={scopeName}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <PortalNavBar
          contextLabel={contextLabel || scopeName}
          contextSub={contextSub}
          backHref={backHref}
          backLabel={backLabel}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
