import React, { useState } from 'react';
import { StudentProfile, Tab } from '../types';
import {
  Flame,
  Award,
  Calendar,
  CheckCircle2,
  Circle,
  ArrowUpRight,
  FileText,
  Radar,
  GitCommit,
  BookOpen,
  Sparkles,
  Clock,
  Building,
  Target,
  ChevronRight,
} from 'lucide-react';

interface HomeDashboardProps {
  student: StudentProfile;
  setActiveTab: (tab: Tab) => void;
  onOpenMentor: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  student,
  setActiveTab,
  onOpenMentor,
}) => {
  const [tasks, setTasks] = useState([
    {
      id: 't1',
      text: 'Finalize Common App Main Essay outline (2 AM CodeLab app crash hook)',
      category: 'Essay Coach',
      tab: 'essay' as Tab,
      completed: false,
    },
    {
      id: 't2',
      text: 'Submit Computer Vision Research Abstract to IRIS Science Fair 2026',
      category: 'Opportunity Radar',
      tab: 'opportunities' as Tab,
      completed: true,
    },
    {
      id: 't3',
      text: 'Take SAT Digital Practice Test #4 (Target score: 1560+)',
      category: 'SAT Prep',
      tab: 'courses' as Tab,
      completed: false,
    },
    {
      id: 't4',
      text: 'Request recommendation letter from AP Physics & CS teacher',
      category: 'Roadmap',
      tab: 'roadmap' as Tab,
      completed: false,
    },
  ]);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Grade 11 · Day 14 Daily Habit Streak</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Good morning, Aarav Mehta 👋
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
              Delhi Public School, R.K. Puram · Target: US/UK CS + Business Programs. Your profile score is up 17 points this quarter!
            </p>
          </div>

          <button
            onClick={onOpenMentor}
            className="shrink-0 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-xl shadow-blue-900/30 border border-blue-400/30 flex items-center gap-2 transition-all transform hover:scale-[1.02]"
          >
            <Sparkles className="w-4 h-4 text-blue-200" />
            <span>Ask AI Mentor Strategy</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Profile Score Card */}
        <div className="p-5 rounded-2xl bg-[#08080a] border border-white/10 flex items-center justify-between shadow-xl">
          <div>
            <div className="text-xs font-semibold text-zinc-400">Profile Score</div>
            <div className="text-2xl font-bold text-white mt-1 flex items-baseline gap-2">
              <span>{student.profileScore}</span>
              <span className="text-xs text-emerald-400 font-bold">+17 pts</span>
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">Up from 61 3 mos ago</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Award className="w-5 h-5" />
          </div>
        </div>

        {/* Streak Tracker */}
        <div className="p-5 rounded-2xl bg-[#08080a] border border-white/10 flex items-center justify-between shadow-xl">
          <div>
            <div className="text-xs font-semibold text-zinc-400">Active Streak</div>
            <div className="text-2xl font-bold text-amber-400 mt-1">
              {student.streakDays} Days
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">Consistency bonus active</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Flame className="w-5 h-5 fill-amber-400/20" />
          </div>
        </div>

        {/* Target College Fit */}
        <div className="p-5 rounded-2xl bg-[#08080a] border border-white/10 flex items-center justify-between shadow-xl">
          <div>
            <div className="text-xs font-semibold text-zinc-400">Stanford Fit Odds</div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">88% Fit</div>
            <div className="text-[11px] text-zinc-500 mt-1">High extracurricular match</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Building className="w-5 h-5" />
          </div>
        </div>

        {/* SAT Diagnostic */}
        <div className="p-5 rounded-2xl bg-[#08080a] border border-white/10 flex items-center justify-between shadow-xl">
          <div>
            <div className="text-xs font-semibold text-zinc-400">SAT Diagnostic</div>
            <div className="text-2xl font-bold text-white mt-1">1510 / 1600</div>
            <div className="text-[11px] text-zinc-500 mt-1">Target: {student.satTarget}</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Target className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Daily AI Action Checklist & Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily AI Action Checklist */}
          <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <h2 className="text-base font-bold text-white">
                  Today’s Priority AI Action Items
                </h2>
              </div>
              <span className="text-xs text-zinc-400 font-semibold">
                {tasks.filter((t) => t.completed).length} of {tasks.length} Done
              </span>
            </div>

            <div className="space-y-2.5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                    task.completed
                      ? 'bg-zinc-950/40 border-white/5 opacity-60'
                      : 'bg-zinc-900/40 border-white/10 hover:border-blue-500/40'
                  }`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="mt-0.5 shrink-0"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-500 hover:text-white" />
                    )}
                  </button>
                  <div className="flex-1 text-xs">
                    <span
                      className={`font-medium ${
                        task.completed
                          ? 'line-through text-zinc-500'
                          : 'text-zinc-200'
                      }`}
                    >
                      {task.text}
                    </span>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="text-[10px] font-semibold text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
                        {task.category}
                      </span>
                      <button
                        onClick={() => setActiveTab(task.tab)}
                        className="text-[10px] font-semibold text-zinc-400 hover:text-white flex items-center gap-1"
                      >
                        <span>Open Tool</span>
                        <ArrowUpRight className="w-3 h-3 text-blue-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Launch Tools Grid */}
          <div>
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">
              Quick Launch Tools
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setActiveTab('essay')}
                className="p-5 rounded-2xl bg-[#08080a] border border-white/10 hover:border-blue-500/40 text-left transition-all group shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-white flex items-center justify-between">
                  <span>AI Essay Coach</span>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-blue-400 transition-colors" />
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  Draft & critique Common App Main Essay & UC prompts line by line.
                </p>
              </button>

              <button
                onClick={() => setActiveTab('opportunities')}
                className="p-5 rounded-2xl bg-[#08080a] border border-white/10 hover:border-blue-500/40 text-left transition-all group shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Radar className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-white flex items-center justify-between">
                  <span>Opportunity Radar</span>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-purple-400 transition-colors" />
                </div>
                <p className="text-xs text-zinc-400 mt-1">
                  IRIS Science Fair, MIT PRIMES, and study-abroad scholarships.
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Deadlines & Top Universities */}
        <div className="space-y-6">
          {/* Target Universities Status */}
          <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white">
                Target Universities
              </h3>
              <button
                onClick={() => setActiveTab('profile')}
                className="text-xs text-blue-400 hover:underline font-semibold"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {student.targetUniversities.slice(0, 3).map((uni) => (
                <div
                  key={uni.id}
                  className="p-3.5 rounded-2xl bg-zinc-900/40 border border-white/10 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{uni.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        uni.tier === 'Reach'
                          ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20'
                          : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                      }`}
                    >
                      {uni.tier}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400">{uni.program}</div>
                  <div className="flex items-center justify-between pt-1.5 text-[10px] text-zinc-500 border-t border-white/5">
                    <span>Deadline: {uni.deadline}</span>
                    <span className="text-emerald-400 font-bold">{uni.fitScore}% Fit</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines Widget */}
          <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-white font-bold text-sm">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>Upcoming Milestones</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 space-y-1">
                <div className="font-bold text-blue-300 flex items-center justify-between">
                  <span>IRIS Science Fair Registration</span>
                  <span className="text-[10px] bg-blue-500/20 text-blue-200 px-2 py-0.5 rounded-full font-bold">24 Days Left</span>
                </div>
                <div className="text-[11px] text-zinc-300">Submit Computer Vision research abstract</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-1">
                <div className="font-bold text-white flex items-center justify-between">
                  <span>Stanford REA Application</span>
                  <span className="text-[10px] text-zinc-400">Nov 1, 2026</span>
                </div>
                <div className="text-[11px] text-zinc-400">Common App Main + Supplemental Essays</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
