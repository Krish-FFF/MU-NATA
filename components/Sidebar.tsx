
import React from 'react';
import { AppMode, UserRole } from '../types';
import { MessageSquare, Eye, Mic, Users, LayoutDashboard, Briefcase } from './Icons';

interface SidebarProps {
  currentMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentMode, onModeChange, userRole, onRoleChange }) => {
  const brandItems = [
    { mode: AppMode.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { mode: AppMode.MARKETPLACE, label: 'Marketplace', icon: Users },
    { mode: AppMode.AI_SCOUT, label: 'AI Scout', icon: MessageSquare },
    { mode: AppMode.CONTENT_INTEL, label: 'Content Intel', icon: Eye },
  ];

  const influencerItems = [
    { mode: AppMode.DASHBOARD, label: 'My Stats', icon: LayoutDashboard },
    { mode: AppMode.MARKETPLACE, label: 'Opportunities', icon: Briefcase },
    { mode: AppMode.COACH_LIVE, label: 'Pitch Coach', icon: Mic },
    { mode: AppMode.CONTENT_INTEL, label: 'Content Audit', icon: Eye },
  ];

  const menuItems = userRole === 'BRAND' ? brandItems : influencerItems;

  return (
    <aside className="w-20 md:w-72 bg-[#0B0F19] border-r border-white/5 flex flex-col py-6 relative z-50">
      {/* Logo Area */}
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white font-bold text-lg">
          I
        </div>
        <span className="hidden md:block text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          ICY
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        <div className="px-4 mb-2">
          <p className="hidden md:block text-xs font-bold text-slate-500 uppercase tracking-widest">
            {userRole} Menu
          </p>
        </div>
        {menuItems.map((item) => {
          const isActive = currentMode === item.mode;
          return (
            <button
              key={item.mode}
              onClick={() => onModeChange(item.mode)}
              className={`
                w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                ${isActive 
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }
              `}
            >
              <item.icon 
                className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} 
                size={22} 
              />
              <span className={`hidden md:block font-medium text-sm ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Role Switcher */}
      <div className="px-4 mt-auto">
        <div className="hidden md:block p-1 bg-slate-900/50 rounded-xl border border-white/5 backdrop-blur-sm">
          <div className="grid grid-cols-2 gap-1">
             <button
               onClick={() => onRoleChange('BRAND')}
               className={`py-2 text-xs font-bold rounded-lg transition-all ${userRole === 'BRAND' ? 'bg-slate-800 text-white shadow-sm border border-white/5' : 'text-slate-500 hover:text-slate-300'}`}
             >
               Brand
             </button>
             <button
               onClick={() => onRoleChange('INFLUENCER')}
               className={`py-2 text-xs font-bold rounded-lg transition-all ${userRole === 'INFLUENCER' ? 'bg-slate-800 text-white shadow-sm border border-white/5' : 'text-slate-500 hover:text-slate-300'}`}
             >
               Creator
             </button>
          </div>
        </div>
        
        {/* Mobile Toggle */}
        <div className="md:hidden flex justify-center">
           <button 
             onClick={() => onRoleChange(userRole === 'BRAND' ? 'INFLUENCER' : 'BRAND')} 
             className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-white"
           >
             {userRole === 'BRAND' ? 'B' : 'C'}
           </button>
        </div>
      </div>
    </aside>
  );
};
