import React from 'react';
import { StudentProfile } from '../types';
import {
  Award,
  BookOpen,
  Building,
  CheckCircle2,
  ExternalLink,
  Flame,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';

interface ProfileTabProps {
  student: StudentProfile;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({ student }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Profile Header Hero */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-lg shrink-0">
              <div className="w-full h-full bg-[#08080a] rounded-[14px] flex items-center justify-center font-bold text-xl text-white">
                AM
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white">
                  {student.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-[11px] font-bold">
                  {student.gradeAge}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>{student.school}</span>
              </p>
              <div className="text-[11px] text-zinc-500 mt-1">
                Target: {student.targetPathways}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-white/10 text-center min-w-[110px]">
              <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                Profile Score
              </div>
              <div className="text-2xl font-bold text-blue-400 mt-0.5">
                {student.profileScore} / 100
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-white/10 text-center min-w-[110px]">
              <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                Streak
              </div>
              <div className="text-2xl font-bold text-white mt-0.5 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                <span>{student.streakDays}d</span>
              </div>
            </div>
          </div>
        </div>

        {/* Signature Achievement Banner */}
        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-blue-400 uppercase tracking-wider text-[10px] block">
              Signature Achievement
            </span>
            <span className="text-zinc-200 font-medium">
              {student.signatureAchievement}
            </span>
          </div>
        </div>
      </div>

      {/* Grid Row: Academics & Testing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Performance */}
        <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            <h2 className="text-sm font-bold text-white">
              Academic Record & Test Scores
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/40 border border-white/10">
              <span className="text-zinc-400">Grade 10 Board GPA</span>
              <span className="font-bold text-white">{student.gpa}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/40 border border-white/10">
              <span className="text-zinc-400">SAT Diagnostic Score</span>
              <span className="font-bold text-blue-400">
                {student.satScore} (Target: {student.satTarget})
              </span>
            </div>

            <div>
              <div className="text-zinc-400 mb-2 font-semibold">AP Coursework & Exams</div>
              <div className="space-y-1.5">
                {student.apCourses.map((ap, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 rounded-lg bg-zinc-900/40 border border-white/10 font-mono text-[11px] text-zinc-200 flex items-center justify-between"
                  >
                    <span>{ap}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Career & Subject Directions */}
        <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-2xl">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <Trophy className="w-5 h-5 text-blue-400" />
            <h2 className="text-sm font-bold text-white">
              Career Direction & Subject Alignment
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="text-zinc-400 mb-2 font-semibold">Ranked Career Paths</div>
              <div className="space-y-1.5">
                {student.careerDirections.map((cd, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-xl bg-zinc-900/40 border border-white/10 font-medium text-white"
                  >
                    {cd}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-zinc-400 mb-2 font-semibold">Recommended Stream Focus</div>
              <div className="flex flex-wrap gap-2">
                {student.recommendedSubjects.map((sub, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-[11px]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Target Universities List */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5 text-blue-400" />
            <h2 className="text-sm font-bold text-white">
              Target Universities Wishlist ({student.targetUniversities.length})
            </h2>
          </div>
          <span className="text-xs text-zinc-400">Filtered for CS + Business</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {student.targetUniversities.map((uni) => (
            <div
              key={uni.id}
              className="p-4 rounded-2xl bg-zinc-900/40 border border-white/10 hover:border-blue-500/40 transition-all space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-white text-sm">{uni.name}</h3>
                  <p className="text-[11px] text-zinc-400">{uni.country} · {uni.location}</p>
                </div>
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

              <div className="text-xs font-medium text-blue-300">{uni.program}</div>

              {/* Progress Fit Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>Admissions Fit</span>
                  <span className="font-bold text-emerald-400">{uni.fitScore}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
                    style={{ width: `${uni.fitScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500">
                <span>Acceptance: {uni.acceptanceRate}</span>
                <span>Deadline: {uni.deadline}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Extracurriculars */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 space-y-4 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Layers className="w-5 h-5 text-blue-400" />
          <h2 className="text-sm font-bold text-white">
            Extracurricular Activities & Leadership
          </h2>
        </div>

        <div className="space-y-3">
          {student.extracurriculars.map((ec) => (
            <div
              key={ec.id}
              className="p-4 rounded-2xl bg-zinc-900/40 border border-white/10 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="font-bold text-white text-sm">
                  {ec.title} · <span className="text-blue-400">{ec.organization}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 text-[10px] font-bold border border-blue-500/20">
                  {ec.tier}
                </span>
              </div>
              <div className="text-[11px] text-zinc-500">
                {ec.hoursPerWeek} hrs/wk · {ec.weeksPerYear} wks/yr
              </div>
              <p className="text-zinc-300 leading-relaxed">{ec.impact}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
