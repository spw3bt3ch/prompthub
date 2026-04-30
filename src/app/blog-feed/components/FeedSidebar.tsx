'use client';

import React, { useState } from 'react';
import { Tag, ChevronDown } from 'lucide-react';
import type { TagVariant } from '../data/mockPosts';

interface FeedSidebarProps {
  allTags: Array<{ label: string; variant: TagVariant; count: number }>;
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
}

const variantDot: Record<TagVariant, string> = {
  violet: 'bg-violet-400',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  rose: 'bg-rose-400',
  zinc: 'bg-zinc-400',
  blue: 'bg-blue-400',
  pink: 'bg-pink-400',
};

export default function FeedSidebar({ allTags, selectedTags, onToggleTag }: FeedSidebarProps) {
  const [showAll, setShowAll] = useState(false);
  const displayedTags = showAll ? allTags : allTags.slice(0, 8);

  return (
    <div className="sticky top-24 space-y-5">
      {/* Topics filter */}
      <div className="card-elevated p-4">
        <div className="flex items-center gap-2 mb-4">
          <Tag size={13} className="text-violet-400" />
          <span className="text-xs font-600 uppercase tracking-widest text-zinc-400">Topics</span>
        </div>

        <div className="space-y-1">
          {displayedTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.label);
            return (
              <button
                key={`sidebar-tag-${tag.label}`}
                onClick={() => onToggleTag(tag.label)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all duration-150 ${
                  isSelected
                    ? 'bg-violet-500/15 border border-violet-500/30'
                    : 'hover:bg-zinc-800/60'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${variantDot[tag.variant]}`} />
                <span className={`text-xs font-medium flex-1 ${isSelected ? 'text-violet-300' : 'text-zinc-400'}`}>
                  {tag.label}
                </span>
                <span className="text-[10px] text-zinc-600 tabular-nums">{tag.count}</span>
              </button>
            );
          })}
        </div>

        {allTags.length > 8 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full flex items-center justify-center gap-1 mt-3 py-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            {showAll ? 'Show less' : `Show ${allTags.length - 8} more`}
            <ChevronDown size={12} className={`transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Write CTA */}
      <div className="p-4 rounded-xl border border-dashed border-violet-500/30 bg-violet-500/5 text-center">
        <p className="text-xs font-600 text-violet-300 mb-1.5">Share your techniques</p>
        <p className="text-[11px] text-zinc-500 mb-3 leading-relaxed">
          Write a post and reach 14,000+ prompt engineers.
        </p>
        <button className="w-full py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-600 text-white transition-all duration-150 active:scale-95">
          Write a post
        </button>
      </div>
    </div>
  );
}