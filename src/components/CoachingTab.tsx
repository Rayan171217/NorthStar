import React, { useState } from 'react';
import {
  Users,
  Calendar,
  Sparkles,
  Mic,
  MessageSquare,
  CheckCircle2,
  Clock,
  Send,
  Award,
} from 'lucide-react';

export const CoachingTab: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const [interviewMode, setInterviewMode] = useState(false);
  const [interviewStep, setInterviewStep] = useState(0);
  const [userResponse, setUserResponse] = useState('');
  const [interviewLog, setInterviewLog] = useState<
    Array<{ q: string; a?: string; feedback?: string }>
  >([
    {
      q: 'Welcome to your Stanford admissions mock interview. To start, explain why you founded DPS CodeLab and what unique problem it solved in your community.',
    },
  ]);

  const slots = [
    { time: 'Aug 10, 4:00 PM IST', mentor: 'Dr. Evelyn Vance (Former Stanford Admissions Officer)' },
    { time: 'Aug 12, 6:30 PM IST', mentor: 'Marcus Sterling (Imperial College London CS Lead)' },
    { time: 'Aug 15, 5:00 PM IST', mentor: 'Sarah Lin (Fulbright & Ivy League Strategist)' },
  ];

  const handleBookSlot = (time: string) => {
    setSelectedSlot(time);
    setBooked(true);
  };

  const handleSendInterviewAnswer = () => {
    if (!userResponse.trim()) return;

    const currentLog = [...interviewLog];
    currentLog[interviewStep].a = userResponse;
    currentLog[interviewStep].feedback =
      'Strong technical grounding! Excellent quantification of the 2 Android apps shipped. Next time, connect your peer teaching philosophy directly to Stanford’s CS + Management curriculum.';

    if (interviewStep === 0) {
      currentLog.push({
        q: 'Great answer. Now, walk me through a technical failure you faced in robotics or app development and how it changed your leadership approach.',
      });
      setInterviewStep(1);
    }

    setInterviewLog(currentLog);
    setUserResponse('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Admissions Mentorship & Interview Prep</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Counseling & AI Mock Interviews
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Book 1-on-1 strategy sessions or practice real-time admissions interviews with instant AI feedback.
          </p>
        </div>

        <button
          onClick={() => setInterviewMode(!interviewMode)}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xl shadow-blue-900/30 border border-blue-400/30 flex items-center gap-2 transition-all shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>{interviewMode ? 'View Counselor Slots' : 'Launch AI Mock Interview'}</span>
        </button>
      </div>

      {!interviewMode ? (
        /* Counselor Booking View */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {slots.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base">
                  1-on-1 Strategy Sync
                </h3>
                <div className="text-xs font-semibold text-blue-300">{s.mentor}</div>
                <div className="text-xs text-zinc-400 flex items-center gap-1.5 font-mono">
                  <Clock className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{s.time}</span>
                </div>
              </div>

              <button
                onClick={() => handleBookSlot(s.time)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all ${
                  booked && selectedSlot === s.time
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
                }`}
              >
                {booked && selectedSlot === s.time ? '✓ Session Confirmed' : 'Book Session'}
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* AI Mock Interview Simulator */
        <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
              <Mic className="w-4 h-4" />
              <span>Stanford / Imperial Admissions Mock Simulator</span>
            </div>
            <span className="text-xs text-zinc-400 font-semibold">
              Question {interviewStep + 1} of 5
            </span>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {interviewLog.map((log, idx) => (
              <div key={idx} className="space-y-3">
                {/* Interviewer Question */}
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 text-xs text-zinc-200 space-y-1">
                  <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">
                    Interviewer Question
                  </div>
                  <div className="font-medium text-white">{log.q}</div>
                </div>

                {/* User Answer */}
                {log.a && (
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-white/10 text-xs text-zinc-300 space-y-1 ml-4">
                    <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                      Your Response
                    </div>
                    <p>{log.a}</p>
                  </div>
                )}

                {/* AI Evaluation */}
                {log.feedback && (
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200 ml-4 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-emerald-400 block text-[10px] uppercase">
                        AI Evaluator Feedback
                      </span>
                      <span>{log.feedback}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 pt-2">
            <textarea
              value={userResponse}
              onChange={(e) => setUserResponse(e.target.value)}
              rows={2}
              placeholder="Type your spoken answer here or click mic..."
              className="flex-1 p-3 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={handleSendInterviewAnswer}
              className="p-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
