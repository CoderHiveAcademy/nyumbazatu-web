'use client';

import React, { useState } from 'react';
import HubTopNav from './HubTopNav';
import RecentWorkspacesRail from './RecentWorkspacesRail';
import OrganizationConsoleCard from './OrganizationConsoleCard';
import AssetWorkspaceGrid from './AssetWorkspaceGrid';
import EnabledServicesPanel from './EnabledServicesPanel';
import SelfServiceCard from './SelfServiceCard';
import { Toaster } from 'sonner';

export default function WorkspaceHubScreen() {
  const [activeCompany, setActiveCompany] = useState('savanna-lodges');

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />
      <HubTopNav activeCompany={activeCompany} onCompanyChange={setActiveCompany} />

      <main className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 py-8 space-y-8">
        {/* Recent workspaces */}
        <RecentWorkspacesRail />

        {/* Main grid: org console + services */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <OrganizationConsoleCard />
            <AssetWorkspaceGrid />
          </div>
          <div className="space-y-6">
            <EnabledServicesPanel />
            <SelfServiceCard />
          </div>
        </div>
      </main>
    </div>
  );
}