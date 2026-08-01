import React from 'react';
import { Tab, StudentProfile } from '../types';
import {
  Compass,
  Flame,
  Award,
  Bell,
  Search,
  UserCheck,
  LogOut,
  Sparkles,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

interface NavbarProps {
  student: StudentProfile;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  isAuthenticated: boolean;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenOnboarding: () => void;
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  student,
  activeTab,
  setActiveTab,
  isAuthenticated,
  onOpenLogin,
  onLogout,
  onOpenOnboarding,
  isSidebarOpen,
  onToggleSidebar,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button + Brand Logo */}
        <div className="flex items-center gap-3">
          {isAuthenticated && onToggleSidebar && (
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none border border-white/10"
              aria-label="Toggle Sidebar Menu"
            >
              {isSidebarOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5" />}
            </button>
          )}

          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#050505] rounded-[10px] flex items-center justify-center">
                <Compass className="w-4 h-4 text-blue-400 group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                NorthStar
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </span>
              <p className="text-[10px] font-semibold text-zinc-400 tracking-wider uppercase">
                AI Admissions Operating System
              </p>
            </div>
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6 relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Stanford, IRIS Science Fair, SAT Math, or Common App essays..."
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500/80 transition-colors"
          />
        </div>

        {/* User Quick Controls / Status */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              {/* Streak Widget */}
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-semibold"
                title={`${student.streakDays} day active daily habit streak!`}
              >
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                <span>{student.streakDays}d Streak</span>
              </div>

              {/* Profile Score Pill */}
              <button
                onClick={() => setActiveTab('profile')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-xs text-blue-300 transition-all group"
              >
                <Award className="w-4 h-4 text-blue-400" />
                <span className="font-semibold text-white">
                  Score: {student.profileScore}
                </span>
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded-full border border-emerald-500/30">
                  +17
                </span>
              </button>

              {/* Restart Onboarding Intake */}
              <button
                onClick={onOpenOnboarding}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-zinc-300 transition-colors font-medium"
                title="Re-run Conversational AI Onboarding"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Retake Assessment</span>
              </button>

              {/* Notifications */}
              <button className="relative p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500"></span>
              </button>

              {/* User Avatar */}
              <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow">
                  <div className="w-full h-full bg-[#050505] rounded-[9px] flex items-center justify-center font-bold text-xs text-white">
                    AM
                  </div>
                </div>
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-semibold text-white leading-tight">
                    {student.name}
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    {student.school.split(',')[0]}
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="p-1.5 text-zinc-500 hover:text-rose-400 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenLogin}
                className="px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 px-5 py-2 bg-white text-black text-xs font-bold rounded-full uppercase tracking-tighter hover:bg-zinc-200 transition-all shadow-md"
              >
                Get Started
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
