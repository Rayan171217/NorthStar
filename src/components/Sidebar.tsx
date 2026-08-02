import React, { useState } from 'react';
import { Tab } from '../types';
import {
  LayoutDashboard,
  User,
  GitCommit,
  Radar,
  FileText,
  Briefcase,
  BookOpen,
  Users,
  Compass,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  BrainCircuit,
  CreditCard,
} from 'lucide-react';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

interface NavItem {
  id: Tab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen = false,
  onClose,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Student Profile', icon: User },
    { id: 'quiz', label: '30-Q Career Assessment', icon: BrainCircuit, badge: 'AI Quiz' },
    { id: 'roadmap', label: 'Strategy Roadmap', icon: GitCommit, badge: 'Q2 Active' },
    { id: 'opportunities', label: 'Opportunity Radar', icon: Radar, badge: '5 New' },
    { id: 'essay', label: 'AI Essay Coach', icon: FileText, badge: 'AI' },
    { id: 'resume', label: 'Resume & Portfolio', icon: Briefcase },
    { id: 'courses', label: 'Courses & Prep', icon: BookOpen },
    { id: 'coaching', label: 'Coaching & Mock Prep', icon: Users },
    { id: 'articles', label: 'Guides & AI Chats', icon: Compass, badge: '3 Chats' },
    { id: 'pricing', label: 'Pricing & Plans', icon: CreditCard, badge: 'INR ₹' },
    { id: 'settings', label: 'Settings & API Keys', icon: Settings },
  ];

  const handleSelectTab = (tab: Tab) => {
    setActiveTab(tab);
    if (onClose) {
      onClose();
    }
  };

  const renderNavContent = (collapsed: boolean) => (
    <div className="flex flex-col justify-between h-full space-y-6">
      <div className="space-y-1">
        <div className="flex items-center justify-between px-3 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
          {!collapsed && <span>Main Navigation</span>}
          {/* Collapse button on desktop */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-colors"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 mx-auto" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectTab(item.id)}
              title={collapsed ? item.label : undefined}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-lg shadow-blue-900/40 border border-blue-400/30'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-500 group-hover:text-zinc-200'
                  }`}
                />
                {!collapsed && <span>{item.label}</span>}
              </div>
              {!collapsed && item.badge && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : item.badge === 'AI'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Target University Focus Card */}
      {!collapsed && (
        <div className="p-4 rounded-2xl bg-[#0d0d10] border border-white/10 text-zinc-200 shadow-xl space-y-1">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Top Match Priority</span>
          </div>
          <div className="text-sm font-bold text-white">Stanford University</div>
          <div className="text-[11px] text-zinc-400">BS Computer Science & Management</div>
          <div className="mt-3 flex items-center justify-between text-[11px] font-semibold border-t border-white/10 pt-2.5">
            <span className="text-zinc-400">Target Deadline:</span>
            <span className="text-amber-400 font-bold">Nov 1 (REA)</span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 bg-[#08080a] border-r border-white/10 p-4 sticky top-[65px] h-[calc(100vh-65px)] z-20 transition-all duration-300 overflow-y-auto custom-scrollbar ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderNavContent(isCollapsed)}
      </aside>

      {/* Mobile / Tablet Drawer Sidebar Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />

          {/* Slide-out Drawer */}
          <div className="relative w-72 max-w-[85vw] bg-[#08080a] border-r border-white/10 p-5 flex flex-col justify-between h-full z-10 shadow-2xl overflow-y-auto custom-scrollbar animate-fade-in">
            <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Navigation
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {renderNavContent(false)}
          </div>
        </div>
      )}
    </>
  );
};

