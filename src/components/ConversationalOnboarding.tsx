import React, { useState, useEffect } from 'react';
import {
  Compass,
  Sparkles,
  Send,
  Award,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Flame,
  Star,
  Zap,
} from 'lucide-react';
import { StudentProfile } from '../types';

interface ConversationalOnboardingProps {
  initialStudent: StudentProfile;
  onComplete: (updatedProfile: StudentProfile) => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  options?: string[];
}

export const ConversationalOnboarding: React.FC<ConversationalOnboardingProps> = ({
  initialStudent,
  onComplete,
}) => {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Hello! I am NorthStar, your AI admissions strategy consultant. Let's build your target college roadmap in under 2 minutes. First, what is your full name and current school?",
      options: [
        'Aarav Mehta (Delhi Public School, R.K. Puram)',
        'Riya Sharma (Cathedral & John Connon, Mumbai)',
        'Kabir Kapoor (Modern School, Barakhamba)',
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRevealingScore, setIsRevealingScore] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(61);

  const questions = [
    {
      q: "Great to meet you! What grade are you in (Grades 9 to 12), and what subjects/degree pathways inspire you most?",
      options: [
        'Grade 11 · US/UK CS + Business Programs & IIT JEE',
        'Grade 9 · Pre-Law, Public Policy & Debate',
        'Grade 12 · Economics & Data Science',
        'Grade 10 · Pre-Med & Bioengineering',
      ],
    },
    {
      q: "What is your single most impressive project or leadership initiative so far?",
      options: [
        'Founded school coding club (CodeLab); shipped 2 Android apps with 1,800+ users',
        'Captain of Varsity Robotics Team & FIRST FTC State Champion',
        'Published AI research paper on traffic signal optimization',
      ],
    },
    {
      q: "Which dream universities are at the very top of your application wishlist?",
      options: [
        'Stanford, MIT, Imperial College London, Cambridge, IIT Bombay',
        'Harvard, Princeton, Oxford, ETH Zurich',
        'UC Berkeley, UCLA, Carnegie Mellon, University of Toronto',
      ],
    },
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // Add User Message
    const updatedMessages = [...messages, { sender: 'user' as const, text }];
    setMessages(updatedMessages);
    setInputValue('');

    // Advance Step
    if (step < questions.length) {
      const nextQ = questions[step];
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: 'ai', text: nextQ.q, options: nextQ.options },
        ]);
        setStep((s) => s + 1);
      }, 600);
    } else {
      // Trigger Score Reveal
      setTimeout(() => {
        setIsRevealingScore(true);
      }, 700);
    }
  };

  // Score count up effect
  useEffect(() => {
    if (isRevealingScore) {
      let current = 61;
      const interval = setInterval(() => {
        current += 1;
        if (current >= 78) {
          current = 78;
          clearInterval(interval);
        }
        setAnimatedScore(current);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isRevealingScore]);

  return (
    <div className="min-h-screen bg-[#100d2e] text-indigo-100 flex items-center justify-center p-4 lg:p-8">
      {!isRevealingScore ? (
        <div className="w-full max-w-2xl bg-[#16133a] border border-indigo-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Intake Header */}
          <div className="flex items-center justify-between border-b border-indigo-900/60 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-indigo-600 p-0.5 shadow">
                <div className="w-full h-full bg-[#181442] rounded-[10px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <div className="text-sm font-serif font-bold text-white">
                  NorthStar AI Intake
                </div>
                <div className="text-[11px] text-indigo-300/80">
                  Step {step + 1} of 4 · Profile Assessment
                </div>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-indigo-900/60 text-[11px] font-semibold text-amber-300">
              {Math.round(((step + 1) / 4) * 100)}% Complete
            </div>
          </div>

          {/* Chat Stream */}
          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-amber-500 text-indigo-950 font-semibold rounded-br-none shadow-md'
                      : 'bg-indigo-900/50 border border-indigo-800/60 text-indigo-100 rounded-bl-none shadow'
                  }`}
                >
                  {m.text}
                </div>

                {/* Quick Select Buttons for AI Questions */}
                {m.sender === 'ai' && m.options && idx === messages.length - 1 && (
                  <div className="mt-3 flex flex-wrap gap-2 max-w-full">
                    {m.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(opt)}
                        className="text-left px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900/80 border border-indigo-700/60 text-indigo-200 text-xs hover:border-amber-500/60 transition-colors flex items-center gap-1.5"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <div className="pt-2 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your response or pick an option above..."
              className="flex-1 px-4 py-3 bg-indigo-950 border border-indigo-800/80 rounded-xl text-xs text-white placeholder-indigo-400 focus:outline-none focus:border-amber-500 transition-colors"
            />
            <button
              onClick={() => handleSendMessage()}
              className="p-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Score Reveal Screen */
        <div className="w-full max-w-xl bg-[#16133a] border border-indigo-800/80 rounded-3xl p-8 shadow-2xl text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <Sparkles className="w-4 h-4" /> Assessment Complete
          </div>

          <h2 className="text-3xl font-serif font-bold text-white">
            Aarav’s NorthStar Profile Score
          </h2>

          {/* Score Dial */}
          <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/20 via-indigo-600/30 to-amber-500/20 animate-pulse"></div>
            <div className="w-36 h-36 rounded-full bg-[#181442] border-4 border-amber-500/80 flex flex-col items-center justify-center shadow-xl">
              <span className="text-4xl font-serif font-bold text-amber-400">
                {animatedScore}
              </span>
              <span className="text-[10px] text-indigo-300 font-semibold tracking-widest uppercase">
                / 100 Score
              </span>
            </div>
          </div>

          <p className="text-xs text-indigo-200 max-w-md mx-auto">
            Your score increased from <span className="font-bold text-amber-300">61</span> to{' '}
            <span className="font-bold text-emerald-400">78 (+17 pts)</span> after factoring in your DPS CodeLab Android app launches & Olympiad rank.
          </p>

          {/* Sub-scores */}
          <div className="grid grid-cols-2 gap-3 text-left max-w-md mx-auto">
            <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-800/50">
              <div className="text-[11px] text-indigo-300">Academic Rigor</div>
              <div className="text-sm font-bold text-white mt-0.5">88 / 100</div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-800/50">
              <div className="text-[11px] text-indigo-300">Tier-1 Leadership</div>
              <div className="text-sm font-bold text-amber-400 mt-0.5">76 / 100</div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-800/50">
              <div className="text-[11px] text-indigo-300">Project Portfolio</div>
              <div className="text-sm font-bold text-white mt-0.5">82 / 100</div>
            </div>
            <div className="p-3 rounded-xl bg-indigo-950/70 border border-indigo-800/50">
              <div className="text-[11px] text-indigo-300">Stanford Fit</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">88% Fit</div>
            </div>
          </div>

          <button
            onClick={() => onComplete(initialStudent)}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-indigo-950 font-bold text-xs shadow-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01]"
          >
            <span>Launch Aarav’s NorthStar Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
