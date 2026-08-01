import React, { useState } from 'react';
import { StudentProfile } from '../types';
import {
  Settings,
  ShieldCheck,
  Bell,
  Sparkles,
  Key,
  Save,
  Check,
} from 'lucide-react';

interface SettingsTabProps {
  student: StudentProfile;
  onUpdateStudent: (updated: StudentProfile) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  student,
  onUpdateStudent,
}) => {
  const [name, setName] = useState(student.name);
  const [school, setSchool] = useState(student.school);
  const [targetPathways, setTargetPathways] = useState(student.targetPathways);
  const [notifyDeadlines, setNotifyDeadlines] = useState(true);
  const [notifyRadar, setNotifyRadar] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStudent({
      ...student,
      name,
      school,
      targetPathways,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Settings className="w-4 h-4" />
            <span>Preferences & System Integration</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            NorthStar Settings
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Manage student profile preferences, AI model configuration, and notification triggers.
          </p>
        </div>
      </div>

      {/* Gemini AI API Configuration Card */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-3">
        <div className="flex items-center gap-2 text-blue-400 font-bold text-sm border-b border-white/10 pb-3">
          <Key className="w-4 h-4" />
          <span>Server-Side Gemini AI Integration</span>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed">
          Your app's Gemini API calls have been set up automatically using our recommended server-side approach. You can view or configure your attached API key in the <span className="font-bold text-white">Settings &gt; Secrets</span> panel of Google AI Studio.
        </p>

        <div className="p-3 rounded-2xl bg-zinc-900/80 border border-white/10 flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-400">Active Model: gemini-3.6-flash</span>
          <span className="text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/20">
            ✓ Server Endpoint Ready
          </span>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-4">
        <h2 className="text-sm font-bold text-white border-b border-white/10 pb-3">
          Student Profile Preferences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-zinc-300 mb-1 font-semibold">
              Full Student Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-zinc-300 mb-1 font-semibold">
              High School
            </label>
            <input
              type="text"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="text-xs">
          <label className="block text-zinc-300 mb-1 font-semibold">
            Target Pathways & Degrees
          </label>
          <input
            type="text"
            value={targetPathways}
            onChange={(e) => setTargetPathways(e.target.value)}
            className="w-full p-2.5 bg-zinc-900 border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Notifications */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
            Notification Triggers
          </h3>

          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/10 text-xs">
            <span className="text-white">Upcoming Deadline Reminders</span>
            <input
              type="checkbox"
              checked={notifyDeadlines}
              onChange={(e) => setNotifyDeadlines(e.target.checked)}
              className="accent-blue-500 w-4 h-4 rounded"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-white/10 text-xs">
            <span className="text-white">Opportunity Radar New Match Alerts</span>
            <input
              type="checkbox"
              checked={notifyRadar}
              onChange={(e) => setNotifyRadar(e.target.checked)}
              className="accent-blue-500 w-4 h-4 rounded"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xl shadow-blue-900/30 border border-blue-400/30 flex items-center gap-2 transition-all"
          >
            {saved ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4" />}
            <span>{saved ? 'Changes Saved!' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
