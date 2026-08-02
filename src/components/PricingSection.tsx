import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Star,
  Users,
  Award,
  HelpCircle,
  Clock,
  HeartHandshake,
  Check,
} from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan?: (planName: string, price: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [selectedCurrency, setSelectedCurrency] = useState<'INR'>('INR');
  const [activePlanModal, setActivePlanModal] = useState<string | null>(null);

  const studentPlans = [
    {
      id: 'plan-3m',
      name: '3 Months Starter',
      period: '3 Months Access',
      price: '₹999',
      popular: false,
      badge: 'Quarterly Prep',
      description: 'Ideal for Grade 9–12 students kicking off essay drafts, profile scoring, and quarterly milestones.',
      features: [
        'Full AI Profile Assessment & Scoring',
        'Unlimited AI Essay Coach Line-by-Line Rewrites',
        'Global Opportunity Radar (500+ Programs)',
        '30-Question Career Discovery Engine & Roadmap',
        'Standard Email & Chat Support',
      ],
    },
    {
      id: 'plan-6m',
      name: '6 Months Pro',
      period: '6 Months Access',
      price: '₹1,799',
      popular: true,
      badge: 'Most Popular',
      description: 'The sweet spot for Grade 11 & 12 students executing standardized tests and application deadlines.',
      features: [
        'Everything in 3 Months Starter',
        '1-on-1 AI Mentor Strategy Dialogues',
        'Priority College & Major Match Engine',
        'SAT Digital Practice Module & Analytics',
        '1 Free Essay Review Token by Senior Counselor',
        '24/7 Priority Support',
      ],
    },
    {
      id: 'plan-12m',
      name: '12 Months Ultimate',
      period: '12 Months Full Access',
      price: '₹2,999',
      popular: false,
      badge: 'Best Value',
      description: 'Complete multi-year strategy for Grades 9 to 12 building a Tier-1 profile and applying globally.',
      features: [
        'Everything in 6 Months Pro',
        'Multi-Year Portfolio & Extracurricular Tracker',
        'Parent Dashboard Access with Weekly Progress Reports',
        'Unlimited SAT & AP Course Modules',
        '2 Free 1-on-1 Strategy Sync Tokens',
        'Direct Counselor Line & Scholarship Finder',
      ],
    },
  ];

  const highMarginServices = [
    {
      id: 'service-counseling',
      title: 'Career Counselling Session',
      price: '₹1,499',
      unit: '/ session',
      icon: Users,
      badge: '1-on-1 Live',
      description: '60-minute 1-on-1 deep dive with an Ivy League / Oxbridge alumnus counselor on career switches and profile hooks.',
      perks: [
        '60-Minute Dedicated Virtual Strategy Session',
        'Pre-session AI Profile & Resume Audit',
        'Custom 90-Day Action Roadmap Delivery',
        'Session Recording & Action Summary Notes',
      ],
    },
    {
      id: 'service-essay',
      title: 'Essay & Application Review',
      price: '₹1,499',
      unit: 'onwards',
      icon: Award,
      badge: 'Human Expert Review',
      description: 'In-depth line-by-line critique of your Common App main essay or UK UCAS personal statement by expert editors.',
      perks: [
        '48-Hour Turnaround Time',
        'Narrative Hook & Voice Analysis',
        'Grammar, Tone & Structural Polish',
        'Impact Quantification & Red-Pen Edits',
      ],
    },
    {
      id: 'service-package',
      title: 'Application Strategy Package',
      price: '₹9,999',
      unit: 'onwards',
      icon: Sparkles,
      badge: 'End-to-End Concierge',
      description: 'Full-service admissions concierge for Grade 11–12 students applying to top US, UK, and Indian universities.',
      perks: [
        'Dedicated Senior AI Career Mentor & Human Lead',
        'Personalized Multi-Year Career Roadmap',
        'Tailored Opportunity & Internship Matching',
        'Comprehensive Essay & Resume Support (Unlimited)',
        'Full Parent Dashboard & Bi-weekly Strategy Calls',
      ],
    },
  ];

  return (
    <div className="space-y-12">
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Grades 9 to 12 Admissions & Strategy Plans</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Invest in Your Future. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
            Transparent Pricing for Every Stage.
          </span>
        </h1>
        <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
          Start with affordable student subscriptions for Grades 9 to 12. Expand into high-margin 1-on-1 counseling, essay reviews, and concierge packages as you apply.
        </p>
      </div>

      {/* STUDENT SUBSCRIPTION TIERS GRID */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span>Student Subscription Plans</span>
              <span className="text-xs font-normal text-zinc-400">(All prices in INR ₹)</span>
            </h2>
            <p className="text-xs text-zinc-400">Full platform access to AI Mentor, Profile Scoring & Roadmaps</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
            No Hidden Fees
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studentPlans.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 sm:p-8 rounded-3xl border transition-all flex flex-col justify-between space-y-6 relative ${
                plan.popular
                  ? 'bg-gradient-to-b from-blue-950/80 via-[#0a0f2e] to-[#08080a] border-blue-500 shadow-2xl shadow-blue-900/30 scale-105 z-10'
                  : 'bg-[#08080a] border-white/10 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-500 text-indigo-950 text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                  <Star className="w-3 h-3 fill-indigo-950" /> {plan.badge}
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                    {plan.period}
                  </span>
                  {!plan.popular && (
                    <span className="text-[10px] text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-xs text-zinc-400 font-medium">/ term</span>
                  </div>
                  <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                    What's Included:
                  </div>
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  if (onSelectPlan) onSelectPlan(plan.name, plan.price);
                  setActivePlanModal(plan.name);
                }}
                className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-xl transition-all flex items-center justify-center gap-2 ${
                  plan.popular
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/40'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-white/10'
                }`}
              >
                <span>Subscribe for {plan.price}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* HIGH-MARGIN SERVICES & CONCIERGE PACKAGES */}
      <div className="space-y-6 pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> High-Margin Services & Concierge
            </div>
            <h2 className="text-xl font-bold text-white mt-0.5">
              1-on-1 Counselling & Application Packages
            </h2>
          </div>
          <p className="text-xs text-zinc-400">Expand from software into expert-guided human counseling</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highMarginServices.map((service) => {
            const Icon = service.icon;
            const isPackage = service.id === 'service-package';
            return (
              <div
                key={service.id}
                className={`p-6 sm:p-8 rounded-3xl border transition-all flex flex-col justify-between space-y-6 ${
                  isPackage
                    ? 'bg-gradient-to-b from-amber-950/40 via-[#0d0a1a] to-[#08080a] border-amber-500/50 shadow-2xl shadow-amber-900/20'
                    : 'bg-[#08080a] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold">
                      {service.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-3xl font-black text-amber-400">{service.price}</span>
                      <span className="text-xs text-zinc-400">{service.unit}</span>
                    </div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                      Key Package Highlights:
                    </div>
                    {service.perks.map((perk, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (onSelectPlan) onSelectPlan(service.title, service.price);
                    setActivePlanModal(service.title);
                  }}
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold text-xs shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <span>Book {service.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* STRATEGIC REVENUE EXPANSION BANNER */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950 via-zinc-950 to-blue-950 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="text-xs font-bold text-blue-400 uppercase tracking-wider">
            Scalable Business Architecture
          </div>
          <h3 className="text-lg font-bold text-white">
            Start with student subscriptions. Expand into high-margin services, partnerships, and institutional revenue.
          </h3>
          <p className="text-xs text-zinc-400 max-w-2xl">
            NorthStar combines low-friction automated software subscriptions (₹999–₹2,999) for volume user acquisition with premium high-touch consulting packages (₹1,499–₹9,999+) for high LTV expansion.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono font-bold text-amber-400">
            INR ₹ Localized
          </span>
        </div>
      </div>

      {/* Confirmation Modal */}
      {activePlanModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0e0c24] border border-white/20 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 text-center shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Enrollment Initiated</h3>
              <p className="text-xs text-zinc-300">
                You selected <span className="text-amber-400 font-bold">{activePlanModal}</span>. In a live environment, this connects directly to Razorpay / Stripe INR checkout.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900 border border-white/10 text-xs text-left space-y-1">
              <div className="text-zinc-400">Selected Option: <span className="text-white font-bold">{activePlanModal}</span></div>
              <div className="text-zinc-400">Target Audience: <span className="text-white font-bold">Grades 9 to 12</span></div>
              <div className="text-zinc-400">Status: <span className="text-emerald-400 font-bold">Ready for Instant Onboarding</span></div>
            </div>
            <button
              onClick={() => setActivePlanModal(null)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors"
            >
              Continue to Workspace
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
