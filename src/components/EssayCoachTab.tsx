import React, { useState } from 'react';
import { EssayDraft } from '../types';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Wand2,
  Copy,
  Check,
  RefreshCw,
  Send,
} from 'lucide-react';

interface EssayCoachTabProps {
  initialEssays: EssayDraft[];
}

export const EssayCoachTab: React.FC<EssayCoachTabProps> = ({ initialEssays }) => {
  const [essays, setEssays] = useState<EssayDraft[]>(initialEssays);
  const [selectedEssayId, setSelectedEssayId] = useState<string>(
    initialEssays[0]?.id || 'e1'
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentEssay =
    essays.find((e) => e.id === selectedEssayId) || essays[0];

  const wordCount = currentEssay.content.trim()
    ? currentEssay.content.trim().split(/\s+/).length
    : 0;

  const handleTextChange = (text: string) => {
    setEssays((prev) =>
      prev.map((e) => (e.id === currentEssay.id ? { ...e, content: text } : e))
    );
  };

  const handleRunAICritique = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/gemini/essay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          essayText: currentEssay.content,
          promptTitle: currentEssay.promptTitle,
        }),
      });

      const data = await response.json();
      if (data.feedback) {
        setEssays((prev) =>
          prev.map((e) =>
            e.id === currentEssay.id ? { ...e, feedback: data.feedback } : e
          )
        );
      }
    } catch (err) {
      console.error('Error running AI critique:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApplyRewrite = () => {
    if (!currentEssay.feedback?.revisedSnippet) return;
    const parts = currentEssay.content.split('\n\n');
    parts[0] = currentEssay.feedback.revisedSnippet;
    const newContent = parts.join('\n\n');
    handleTextChange(newContent);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(currentEssay.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>Ivy League & Stanford Essay Suite</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            NorthStar AI Essay Coach
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Real-time narrative analysis for Common App, UC PIQs, and UK Oxbridge motivation statements.
          </p>
        </div>

        {/* Prompt Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {essays.map((e) => (
            <button
              key={e.id}
              onClick={() => setSelectedEssayId(e.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                e.id === currentEssay.id
                  ? 'bg-white text-black shadow-md'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              {e.category}
            </button>
          ))}
        </div>
      </div>

      {/* Editor & Critique Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Draft Editor */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h2 className="text-sm font-bold text-white">
                  {currentEssay.promptTitle}
                </h2>
                <span className="text-[11px] text-zinc-500">
                  Last saved: {currentEssay.lastUpdated}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                    wordCount > currentEssay.maxWords
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-zinc-900 text-blue-400 border border-white/10'
                  }`}
                >
                  {wordCount} / {currentEssay.maxWords} Words
                </span>
                <button
                  onClick={handleCopyText}
                  className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-white/10"
                  title="Copy Essay Draft"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <textarea
              value={currentEssay.content}
              onChange={(e) => handleTextChange(e.target.value)}
              rows={14}
              placeholder="Start drafting your essay response here..."
              className="w-full p-4 bg-zinc-900/60 border border-white/10 rounded-2xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-blue-500 leading-relaxed font-sans custom-scrollbar"
            />

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-zinc-500">
                Tip: Start with a concrete moment of action or intellectual failure.
              </span>

              <button
                onClick={handleRunAICritique}
                disabled={isAnalyzing}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xl shadow-blue-900/30 border border-blue-400/30 flex items-center gap-2 transition-all"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing Narrative...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Run AI Line-by-Line Critique</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: AI Critique Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>AI Admissions Evaluation</span>
              </div>
              <span className="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                Score: {currentEssay.feedback?.overallScore || 85} / 100
              </span>
            </div>

            {/* Subscores Grid */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/10">
                <div className="text-[10px] text-zinc-400">Hook Drive</div>
                <div className="text-sm font-bold text-blue-400 mt-0.5">
                  {currentEssay.feedback?.hookScore || 84}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/10">
                <div className="text-[10px] text-zinc-400">Voice</div>
                <div className="text-sm font-bold text-white mt-0.5">
                  {currentEssay.feedback?.voiceScore || 90}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/10">
                <div className="text-[10px] text-zinc-400">Impact</div>
                <div className="text-sm font-bold text-emerald-400 mt-0.5">
                  {currentEssay.feedback?.impactScore || 82}
                </div>
              </div>
            </div>

            {/* Strengths */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Key Strengths
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300 pl-1">
                {(currentEssay.feedback?.strengths || []).map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Areas to Refine
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300 pl-1">
                {(currentEssay.feedback?.improvements || []).map((imp, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggested Opening Snippet */}
            {currentEssay.feedback?.revisedSnippet && (
              <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 space-y-2">
                <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Suggested Hook Revision</span>
                  <button
                    onClick={handleApplyRewrite}
                    className="px-2 py-0.5 rounded bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-[10px] font-bold transition-colors"
                  >
                    Apply Hook
                  </button>
                </div>
                <p className="text-xs text-zinc-200 italic leading-relaxed">
                  "{currentEssay.feedback.revisedSnippet}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
