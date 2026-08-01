import React from 'react';
import {
  Compass,
  Sparkles,
  Award,
  FileText,
  GitCommit,
  Radar,
  ArrowRight,
  CheckCircle2,
  Users,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react';

interface PublicLandingProps {
  onOpenLogin: () => void;
  onStartOnboarding: () => void;
}

export const PublicLanding: React.FC<PublicLandingProps> = ({
  onOpenLogin,
  onStartOnboarding,
}) => {
  return (
    <div className="min-h-screen bg-[#110e30] text-indigo-100 selection:bg-amber-500 selection:text-indigo-950">
      {/* Background Ambient Lights */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-16 pb-20 px-4 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Top Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/60 border border-indigo-700/60 text-amber-400 text-xs font-semibold mb-6 shadow-xl backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Next-Gen College Admissions Strategy Platform</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          The AI Consultant <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
            That Gets You In.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-indigo-200/90 max-w-2xl mx-auto font-normal leading-relaxed">
          From Grade 9 portfolio roadmap to Ivy League & UK Oxbridge acceptances. 
          NorthStar quantifies your profile score, coaches your essays line by line, 
          and aligns your extracurriculars for maximum impact.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStartOnboarding}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5"
          >
            <span>Start AI Profile Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenLogin}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-900/50 hover:bg-indigo-900/80 border border-indigo-700/60 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Sign In (admin / admin)</span>
          </button>
        </div>

        {/* Key Stats Strip */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">94%</div>
            <div className="text-xs text-indigo-300/80 mt-1">Top-30 Placement Rate</div>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">78 / 100</div>
            <div className="text-xs text-indigo-300/80 mt-1">Avg Profile Score Jump</div>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">$4.2M+</div>
            <div className="text-xs text-indigo-300/80 mt-1">Scholarships Awarded</div>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">1,200+</div>
            <div className="text-xs text-indigo-300/80 mt-1">Students Guided</div>
          </div>
        </div>
      </section>

      {/* Interactive Feature Grid Section */}
      <section className="relative z-10 py-16 px-4 lg:px-8 max-w-7xl mx-auto border-t border-indigo-900/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-white">
            Comprehensive Strategy Built for Ambitious High Schoolers
          </h2>
          <p className="text-xs sm:text-sm text-indigo-300/80 mt-2 max-w-xl mx-auto">
            Everything you need to navigate US Common App, UK UCAS, and Indian top university admissions in one unified workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#181545] to-[#141139] border border-indigo-800/60 space-y-4 hover:border-amber-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">Dynamic Profile Scoring</h3>
            <p className="text-xs text-indigo-200/80 leading-relaxed">
              Real-time 0–100 score analyzing academic rigor, Tier-1 leadership impact, standardized testing, and university fit.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#181545] to-[#141139] border border-indigo-800/60 space-y-4 hover:border-amber-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">Line-by-Line AI Essay Coach</h3>
            <p className="text-xs text-indigo-200/80 leading-relaxed">
              Instant feedback on narrative hook, tone, impact quantification, and grammar with single-click AI rewrites.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#181545] to-[#141139] border border-indigo-800/60 space-y-4 hover:border-amber-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Radar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-white">Live Opportunity Radar</h3>
            <p className="text-xs text-indigo-200/80 leading-relaxed">
              Curated feed of global research fellowships, ISEF qualifiers, hackathons, and study-abroad scholarships.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Student Success Teaser */}
      <section className="relative z-10 py-12 px-4 lg:px-8 max-w-5xl mx-auto my-8">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-900/80 via-[#1b174a] to-indigo-900/80 border border-indigo-700/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400" /> Featured Student Profile
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">
              Aarav Mehta · Grade 11, DPS RK Puram
            </h3>
            <p className="text-xs text-indigo-200 max-w-xl">
              Targeting Stanford, MIT & Imperial CS. Raised profile score from 61 to 78/100 through structured coding club leadership and published Android apps.
            </p>
          </div>
          <button
            onClick={onOpenLogin}
            className="shrink-0 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs shadow-lg transition-colors"
          >
            Explore Aarav's Live Profile
          </button>
        </div>
      </section>
    </div>
  );
};
