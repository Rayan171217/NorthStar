import React, { useState } from 'react';
import { RoadmapMilestone } from '../types';
import {
  GitCommit,
  CheckCircle2,
  Clock,
  Plus,
  Sparkles,
  Calendar,
  Filter,
  ArrowRight,
} from 'lucide-react';

interface RoadmapTabProps {
  initialRoadmap: RoadmapMilestone[];
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({ initialRoadmap }) => {
  const [roadmap, setRoadmap] = useState<RoadmapMilestone[]>(initialRoadmap);
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newGrade, setNewGrade] = useState<'Grade 11' | 'Grade 12'>('Grade 11');
  const [newQuarter, setNewQuarter] = useState<'Q3' | 'Q4'>('Q3');
  const [newDesc, setNewDesc] = useState('');

  const toggleStatus = (id: string) => {
    setRoadmap((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          const nextStatus =
            m.status === 'Completed'
              ? 'In Progress'
              : m.status === 'In Progress'
              ? 'Upcoming'
              : 'Completed';
          return { ...m, status: nextStatus };
        }
        return m;
      })
    );
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newItem: RoadmapMilestone = {
      id: `m_${Date.now()}`,
      grade: newGrade,
      quarter: newQuarter,
      title: newTitle,
      category: 'Leadership',
      status: 'Upcoming',
      dueDate: 'Upcoming 2026',
      description: newDesc || 'Target milestone defined by student.',
    };

    setRoadmap([newItem, ...roadmap]);
    setNewTitle('');
    setNewDesc('');
    setIsAddModalOpen(false);
  };

  const filteredRoadmap =
    selectedGrade === 'All'
      ? roadmap
      : roadmap.filter((m) => m.grade === selectedGrade);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <GitCommit className="w-4 h-4" />
            <span>Grade 9 – Grade 12 Admissions Timeline</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Aarav’s High School Strategy Roadmap
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Structured quarterly goals aligned with Stanford REA, Imperial UCAS & IIT JEE targets.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-xl shadow-blue-900/30 border border-blue-400/30 flex items-center gap-2 transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Milestone</span>
        </button>
      </div>

      {/* Grade Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {['All', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'].map((g) => (
          <button
            key={g}
            onClick={() => setSelectedGrade(g)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedGrade === g
                ? 'bg-white text-black font-bold shadow-md'
                : 'bg-zinc-900/60 text-zinc-400 hover:text-white border border-white/10'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Roadmap Timeline List */}
      <div className="space-y-4">
        {filteredRoadmap.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-[#08080a] border border-white/10 shadow-2xl hover:border-blue-500/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 text-[10px] font-bold border border-blue-500/20">
                  {item.grade} · {item.quarter}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-900 text-zinc-400 text-[10px] font-semibold border border-white/5">
                  {item.category}
                </span>
                <span className="text-[11px] text-zinc-500 font-mono">
                  Due: {item.dueDate}
                </span>
              </div>

              <h3 className="font-bold text-white text-base">
                {item.title}
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed max-w-2xl">
                {item.description}
              </p>

              {item.actionItem && (
                <div className="mt-2 p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200 font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Next Action: {item.actionItem}</span>
                </div>
              )}
            </div>

            {/* Status Toggle Button */}
            <button
              onClick={() => toggleStatus(item.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                item.status === 'Completed'
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                  : item.status === 'In Progress'
                  ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                  : 'bg-zinc-900 text-zinc-400 border border-white/10'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{item.status}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Add Milestone Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#08080a] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-white">
              Add New Strategy Milestone
            </h2>

            <form onSubmit={handleAddMilestone} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 mb-1 font-semibold">
                  Milestone Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Publish Research Paper on ArXiv"
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-zinc-300 mb-1 font-semibold">
                    Grade Level
                  </label>
                  <select
                    value={newGrade}
                    onChange={(e: any) => setNewGrade(e.target.value)}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none"
                  >
                    <option value="Grade 11">Grade 11</option>
                    <option value="Grade 12">Grade 12</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-300 mb-1 font-semibold">
                    Quarter
                  </label>
                  <select
                    value={newQuarter}
                    onChange={(e: any) => setNewQuarter(e.target.value)}
                    className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none"
                  >
                    <option value="Q3">Q3</option>
                    <option value="Q4">Q4</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 mb-1 font-semibold">
                  Description
                </label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={3}
                  placeholder="Details and expected output..."
                  className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
