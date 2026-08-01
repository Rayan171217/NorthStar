import React, { useState } from 'react';
import { Opportunity } from '../types';
import {
  Radar,
  Bookmark,
  BookmarkCheck,
  Search,
  Filter,
  ExternalLink,
  Calendar,
  Award,
  Globe,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface OpportunitiesTabProps {
  initialOpportunities: Opportunity[];
}

export const OpportunitiesTab: React.FC<OpportunitiesTabProps> = ({
  initialOpportunities,
}) => {
  const [opportunities, setOpportunities] =
    useState<Opportunity[]>(initialOpportunities);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const toggleBookmark = (id: string) => {
    setOpportunities((prev) =>
      prev.map((op) => (op.id === id ? { ...op, bookmarked: !op.bookmarked } : op))
    );
  };

  const toggleApplied = (id: string) => {
    setOpportunities((prev) =>
      prev.map((op) => (op.id === id ? { ...op, applied: !op.applied } : op))
    );
  };

  const filteredOps = opportunities.filter((op) => {
    const matchesSearch =
      op.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRegion =
      selectedRegion === 'All' || op.region === selectedRegion;
    const matchesCategory =
      selectedCategory === 'All' || op.category === selectedCategory;

    return matchesSearch && matchesRegion && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#08080a] border border-white/10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Radar className="w-4 h-4" />
            <span>Curated Extracurricular Feed</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">
            Global Opportunity Radar
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            Filtered for US/UK/India CS + Business applicants needing scholarship & Tier-1 project visibility.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold">
            {opportunities.filter((o) => o.bookmarked).length} Bookmarked
          </span>
        </div>
      </div>

      {/* Controls Bar: Search & Filters */}
      <div className="p-4 rounded-2xl bg-[#08080a] border border-white/10 shadow-2xl space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search IRIS Science Fair, MIT PRIMES, Google Code-in, scholarships..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Region Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            <span className="text-zinc-500 font-semibold mr-1">Region:</span>
            {['All', 'US', 'UK', 'India', 'Global'].map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRegion(r)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  selectedRegion === r
                    ? 'bg-white text-black font-bold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Category Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
            <span className="text-zinc-500 font-semibold mr-1">Category:</span>
            {['All', 'Research', 'Hackathon', 'Competition', 'Scholarship'].map(
              (c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    selectedCategory === c
                      ? 'bg-white text-black font-bold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10'
                  }`}
                >
                  {c}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Opportunity Cards Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredOps.map((op) => (
          <div
            key={op.id}
            className="p-5 rounded-2xl bg-[#08080a] border border-white/10 shadow-2xl hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold">
                    {op.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-900 text-zinc-300 text-[10px] font-bold border border-white/5">
                    {op.region}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleBookmark(op.id)}
                    className="p-1.5 text-zinc-500 hover:text-amber-400 transition-colors"
                  >
                    {op.bookmarked ? (
                      <BookmarkCheck className="w-5 h-5 text-amber-400 fill-amber-400/20" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <h3 className="font-bold text-white text-base">
                {op.title}
              </h3>
              <div className="text-xs font-semibold text-zinc-400">
                Organized by {op.organizer}
              </div>

              {/* Prize / Perk Highlight */}
              <div className="p-3 rounded-xl bg-zinc-900/60 border border-white/10 text-xs space-y-1">
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Award / Perk
                </div>
                <div className="text-white font-medium">{op.prizeOrPerk}</div>
              </div>

              <div className="text-[11px] text-zinc-400">
                <span className="font-semibold text-zinc-300">Eligibility:</span>{' '}
                {op.eligibility}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {op.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 text-[10px] border border-white/5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <div className="text-zinc-500 flex items-center gap-1 font-mono text-[11px]">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                <span>Deadline: {op.deadline}</span>
              </div>

              <button
                onClick={() => toggleApplied(op.id)}
                className={`px-3.5 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                  op.applied
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{op.applied ? 'Applied' : 'Track Application'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
