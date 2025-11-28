import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { VisionView } from './components/VisionView';
import { LiveView } from './components/LiveView';
import { DashboardView } from './components/DashboardView';
import { MarketplaceView } from './components/MarketplaceView';
import { AppMode, UserRole } from './types';

export default function App() {
  const [role, setRole] = useState<UserRole>('BRAND');
  const [mode, setMode] = useState<AppMode>(AppMode.DASHBOARD);

  // Reset mode when role changes to ensure valid view
  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    setMode(AppMode.DASHBOARD);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      <Sidebar 
        currentMode={mode} 
        onModeChange={setMode} 
        userRole={role}
        onRoleChange={handleRoleChange}
      />
      
      <main className="flex-1 relative overflow-hidden bg-slate-900 shadow-inner">
        {/* Render content based on active mode */}
        <div className="absolute inset-0 transition-opacity duration-300">
           {mode === AppMode.DASHBOARD && <DashboardView userRole={role} />}
           {mode === AppMode.MARKETPLACE && <MarketplaceView userRole={role} />}
           {mode === AppMode.AI_SCOUT && <ChatView />}
           {mode === AppMode.CONTENT_INTEL && <VisionView />}
           {mode === AppMode.COACH_LIVE && <LiveView />}
        </div>
      </main>
    </div>
  );
}