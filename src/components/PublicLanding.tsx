import React, { useState } from 'react';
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
  BrainCircuit,
  CreditCard,
} from 'lucide-react';
import { CareerDiscoveryQuiz } from './CareerDiscoveryQuiz';
import { PricingSection } from './PricingSection';

interface PublicLandingProps {
  onOpenLogin: () => void;
  onStartOnboarding: () => void;
}

export const PublicLanding: React.FC<PublicLandingProps> = ({
  onOpenLogin,
  onStartOnboarding,
}) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'quiz' | 'pricing'>('overview');

  return (
    <div className="min-h-screen bg-[#110e30] text-indigo-100 selection:bg-amber-500 selection:text-indigo-950 pb-20">
      {/* Background Ambient Lights */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl"></div>
      </div>

      {/* Landing Sticky Navigation Bar */}
      <nav className="relative z-20 border-b border-indigo-900/60 bg-[#110e30]/80 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-indigo-600 p-0.5 shadow-lg">
              <div className="w-full h-full bg-[#161240] rounded-[10px] flex items-center justify-center">
                <Compass className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="font-serif font-bold text-lg text-white tracking-wide">NorthStar</span>
              <span className="text-[10px] text-amber-400 font-bold block -mt-1 uppercase tracking-wider">
                Grades 9 to 12 Admissions AI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-indigo-950/80 border border-indigo-800/60">
            <button
              onClick={() => setActiveSection('overview')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeSection === 'overview'
                  ? 'bg-amber-500 text-indigo-950 shadow-md'
                  : 'text-indigo-200 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveSection('quiz')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeSection === 'quiz'
                  ? 'bg-amber-500 text-indigo-950 shadow-md'
                  : 'text-indigo-200 hover:text-white'
              }`}
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>30-Q Career Quiz</span>
            </button>
            <button
              onClick={() => setActiveSection('pricing')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeSection === 'pricing'
                  ? 'bg-amber-500 text-indigo-950 shadow-md'
                  : 'text-indigo-200 hover:text-white'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Pricing (INR ₹)</span>
            </button>
          </div>

          <button
            onClick={onOpenLogin}
            className="hidden sm:flex px-4 py-2 rounded-xl bg-indigo-900/60 hover:bg-indigo-900 border border-indigo-700/60 text-white font-bold text-xs items-center gap-1.5 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Sign In</span>
          </button>
        </div>
      </nav>

      {/* RENDER ACTIVE TAB / VIEW */}
      {activeSection === 'quiz' && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 pt-8">
          <CareerDiscoveryQuiz />
        </div>
      )}

      {activeSection === 'pricing' && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 pt-8">
          <PricingSection onSelectPlan={onOpenLogin} />
        </div>
      )}

      {activeSection === 'overview' && (
        <>
          {/* Hero Section */}
          <section className="relative z-10 pt-12 pb-16 px-4 lg:px-8 max-w-7xl mx-auto text-center">
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-900/60 border border-indigo-700/60 text-amber-400 text-xs font-semibold mb-6 shadow-xl backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Grades 9 to 12 AI Admissions & Career Strategy Platform</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
              The AI Consultant <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
                That Gets You In.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-indigo-200/90 max-w-2xl mx-auto font-normal leading-relaxed">
              Tailored specifically for Grades 9 to 12 students. Discover your top career matches via our 30-question AI assessment, quantify your profile score, and craft Ivy League / Oxbridge applications.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setActiveSection('quiz')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2.5 transition-all transform hover:-translate-y-0.5"
              >
                <BrainCircuit className="w-4 h-4 text-indigo-950" />
                <span>Take 30-Q AI Career Quiz</span>
              </button>
              <button
                onClick={onStartOnboarding}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-900/50 hover:bg-indigo-900/80 border border-indigo-700/60 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <ArrowRight className="w-4 h-4 text-amber-400" />
                <span>Start AI Profile Intake</span>
              </button>
            </div>

            {/* Key Stats Strip */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">94%</div>
                <div className="text-xs text-indigo-300/80 mt-1">Top-30 Placement Rate</div>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white">Grades 9–12</div>
                <div className="text-xs text-indigo-300/80 mt-1">Multi-Year Roadmap</div>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">30 Questions</div>
                <div className="text-xs text-indigo-300/80 mt-1">AI Career Dimension Quiz</div>
              </div>
              <div className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-800/40 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white">₹999/mo</div>
                <div className="text-xs text-indigo-300/80 mt-1">Starting Subscription</div>
              </div>
            </div>
          </section>

          {/* Interactive Feature Grid Section */}
          <section className="relative z-10 py-16 px-4 lg:px-8 max-w-7xl mx-auto border-t border-indigo-900/50">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-white">
                Comprehensive Strategy Built for Ambitious High Schoolers (Grades 9 to 12)
              </h2>
              <p className="text-xs sm:text-sm text-indigo-300/80 mt-2 max-w-xl mx-auto">
                Everything you need to navigate US Common App, UK UCAS, and Indian top university admissions in one unified workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="p-6 rounded-3xl bg-gradient-to-b from-[#181545] to-[#141139] border border-indigo-800/60 space-y-4 hover:border-amber-500/40 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white">30-Question Career Quiz</h3>
                <p className="text-xs text-indigo-200/80 leading-relaxed">
                  Evaluates 15 dimensions across Tech, Medicine, Law, Business & Design to generate top 5 career matches and a 10-point roadmap.
                </p>
                <button
                  onClick={() => setActiveSection('quiz')}
                  className="text-xs font-bold text-amber-400 flex items-center gap-1 hover:underline"
                >
                  <span>Take Quiz Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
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

          {/* Featured Career Quiz Teaser Section */}
          <section className="relative z-10 py-12 px-4 lg:px-8 max-w-5xl mx-auto my-8">
            <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-950 via-[#181545] to-indigo-950 border border-blue-500/40 shadow-2xl space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-left">
                  <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                    <BrainCircuit className="w-4 h-4" /> 30-Question Assessment Engine
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white">
                    Unsure of Your Career Pathway?
                  </h3>
                  <p className="text-xs text-indigo-200 max-w-xl">
                    Instead of guessing, our AI measures your traits across 15 career dimensions to deliver tailored recommendations for Law, Medicine, Computer Science, Quant Finance, and UX Design.
                  </p>
                </div>
                <button
                  onClick={() => setActiveSection('quiz')}
                  className="shrink-0 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-indigo-950 font-extrabold text-xs shadow-xl transition-all flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch 30-Q Career Quiz</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
                <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800/40 text-center font-semibold text-amber-300">
                  🎯 Lawyer Roadmap
                </div>
                <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800/40 text-center font-semibold text-emerald-300">
                  🧠 Psychiatrist Roadmap
                </div>
                <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800/40 text-center font-semibold text-cyan-300">
                  💻 AI Engineer Roadmap
                </div>
                <div className="p-3 rounded-xl bg-indigo-950/60 border border-indigo-800/40 text-center font-semibold text-purple-300">
                  💼 Quant Banker Roadmap
                </div>
              </div>
            </div>
          </section>

          {/* Pricing Preview Section */}
          <section className="relative z-10 py-12 px-4 lg:px-8 max-w-7xl mx-auto">
            <PricingSection onSelectPlan={onOpenLogin} />
          </section>
        </>
      )}
    </div>
  );
};

