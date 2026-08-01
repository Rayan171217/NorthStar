import React, { useState } from 'react';
import { StudentProfile } from '../types';
import {
  Briefcase,
  Download,
  Share2,
  Copy,
  Check,
  Building,
  GraduationCap,
  Award,
  Layers,
  Sparkles,
} from 'lucide-react';

interface ResumeTabProps {
  student: StudentProfile;
}

export const ResumeTab: React.FC<ResumeTabProps> = ({ student }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(
      `https://northstar.aistudio.build/portfolio/aarav-mehta-dps`
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in print:bg-white print:text-black">
      {/* Action Header (Hidden during print) */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 print:hidden">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Briefcase className="w-4 h-4" />
            <span>Ivy League & Common App Standard</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Auto-Generated Resume & Student Portfolio
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Dynamically compiled from Aarav Mehta's Tier-1 activities, honors, and verified academics.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleCopyShareLink}
            className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-200 text-xs font-bold transition-all flex items-center gap-2"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-blue-400" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Portfolio Link'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xl shadow-blue-900/30 border border-blue-400/30 flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF / Print</span>
          </button>
        </div>
      </div>

      {/* Resume Document Box (Harvard / Ivy Layout) */}
      <div className="max-w-4xl mx-auto bg-white text-slate-900 p-8 sm:p-12 rounded-3xl shadow-2xl space-y-6 border border-slate-200 print:shadow-none print:border-none print:p-0">
        {/* Header */}
        <div className="text-center border-b border-slate-300 pb-4 space-y-1">
          <h2 className="text-2xl font-serif font-bold text-slate-900 tracking-tight">
            {student.name.toUpperCase()}
          </h2>
          <div className="text-xs font-medium text-slate-600 flex flex-wrap items-center justify-center gap-3">
            <span>New Delhi, India</span>
            <span>·</span>
            <span>aarav.mehta@dpsrkp.net</span>
            <span>·</span>
            <span>github.com/aarav-mehta-dev</span>
          </div>
        </div>

        {/* Education */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">
            EDUCATION
          </h3>
          <div className="flex items-start justify-between text-xs font-bold">
            <span>{student.school}</span>
            <span>Expected Grad: May 2027</span>
          </div>
          <div className="text-xs text-slate-700 font-medium">
            Grade 10 CBSE Board Aggregate: <span className="font-bold">96.2%</span> · SAT Diagnostic Target: <span className="font-bold">1560+</span>
          </div>
          <div className="text-xs text-slate-600 italic">
            Advanced Coursework: AP Computer Science A (Score 5), AP Calculus BC, AP Physics C Mechanics.
          </div>
        </div>

        {/* Leadership & Extracurriculars */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">
            LEADERSHIP & TIER-1 EXTRACURRICULAR INITIATIVES
          </h3>

          {student.extracurriculars.map((ec) => (
            <div key={ec.id} className="space-y-1 text-xs">
              <div className="flex items-start justify-between font-bold text-slate-900">
                <span>{ec.title} — {ec.organization}</span>
                <span className="font-mono text-[11px] text-slate-600">{ec.hoursPerWeek} hrs/wk</span>
              </div>
              <p className="text-slate-700 leading-relaxed pl-2 border-l-2 border-slate-300">
                {ec.impact}
              </p>
            </div>
          ))}
        </div>

        {/* Honors & Awards */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">
            HONORS & SCHOLASTIC DISTINCTIONS
          </h3>
          <ul className="space-y-1 text-xs text-slate-800 list-disc pl-4">
            {student.honors.map((h) => (
              <li key={h.id}>
                <span className="font-bold">{h.title}</span> ({h.level} Level, {h.year})
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Skills & Interests */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-300 pb-1">
            SKILLS & TECHNICAL PROFICIENCIES
          </h3>
          <div className="text-xs text-slate-800 space-y-1">
            <div>
              <span className="font-bold">Programming Languages:</span> Python (OpenCV, PyTorch), Java, Kotlin (Android SDK), TypeScript, HTML/CSS.
            </div>
            <div>
              <span className="font-bold">Languages:</span> English (Native/Fluent), Hindi (Native), French (Conversational).
            </div>
            <div>
              <span className="font-bold">Interests:</span> Computer Vision, High School STEM Pedagogy, Product Development.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
