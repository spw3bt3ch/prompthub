'use client';

import React, { useState } from 'react';
import { TrendingUp, Users, Bell, BellOff } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '@/components/ui/Badge';

const trendingPosts = [
  { id: 'trending-001', title: 'Building a Multi-Agent Prompt Pipeline That Actually Ships to Production', likes: 1089, tag: 'AI Agents', tagVariant: 'violet' as const },
  { id: 'trending-002', title: 'Prompt Injection Defense: How I Built an LLM Firewall in 200 Lines', likes: 1203, tag: 'Security', tagVariant: 'rose' as const },
  { id: 'trending-003', title: 'The Chain-of-Thought Prompting Playbook: 12 Patterns That Actually Work', likes: 847, tag: 'GPT-4o', tagVariant: 'violet' as const },
  { id: 'trending-004', title: 'Gemini 2.0 Flash vs GPT-4o Mini: A Head-to-Head for Production Use Cases', likes: 892, tag: 'Benchmarks', tagVariant: 'zinc' as const },
];

const suggestedAuthors = [
  { id: 'sugg-001', name: 'Amara Osei', handle: '@amara_llmops', avatar: 'AO', gradient: 'from-rose-500 to-amber-500', posts: 29, followers: '4,612' },
  { id: 'sugg-002', name: 'Priya Nair', handle: '@priya_prompts', avatar: 'PN', gradient: 'from-violet-500 to-pink-500', posts: 47, followers: '3,841' },
  { id: 'sugg-003', name: 'Kenji Watanabe', handle: '@kenji_diffusion', avatar: 'KW', gradient: 'from-amber-500 to-orange-500', posts: 38, followers: '2,341' },
];

export default function TrendingSidebar() {
  const [followed, setFollowed] = useState<Set<string>>(new Set());

  const handleFollow = (authorId: string, name: string) => {
    setFollowed((prev) => {
      const next = new Set(prev);
      if (next.has(authorId)) {
        next.delete(authorId);
        // TODO: Connect to DELETE /api/follows/:authorId
        toast.success(`Unfollowed ${name}`);
      } else {
        next.add(authorId);
        // TODO: Connect to POST /api/follows/:authorId
        toast.success(`Now following ${name}`, { description: "You'll be notified when they post." });
      }
      return next;
    });
  };

  return (
    <div className="sticky top-24 space-y-5">
      {/* Trending posts */}
      <div className="card-elevated p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={13} className="text-cyan-400" />
          <span className="text-xs font-600 uppercase tracking-widest text-zinc-400">Trending this week</span>
        </div>
        <div className="space-y-3">
          {trendingPosts.map((post, i) => (
            <div key={post.id} className="flex items-start gap-3 group cursor-pointer">
              <span className="text-xs font-700 text-zinc-700 tabular-nums w-4 shrink-0 pt-0.5">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-zinc-300 leading-snug group-hover:text-white transition-colors line-clamp-2 mb-1.5">
                  {post.title}
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant={post.tagVariant} size="xs">{post.tag}</Badge>
                  <span className="text-[10px] text-zinc-600 tabular-nums">{post.likes.toLocaleString()} likes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested authors */}
      <div className="card-elevated p-4">
        <div className="flex items-center gap-2 mb-4">
          <Users size={13} className="text-violet-400" />
          <span className="text-xs font-600 uppercase tracking-widest text-zinc-400">Who to follow</span>
        </div>
        <div className="space-y-3">
          {suggestedAuthors.map((author) => {
            const isFollowing = followed.has(author.id);
            return (
              <div key={author.id} className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${author.gradient} flex items-center justify-center text-[11px] font-700 text-white shrink-0`}>
                  {author.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-600 text-white truncate">{author.name}</p>
                  <p className="text-[10px] text-zinc-500 tabular-nums">{author.followers} followers</p>
                </div>
                <button
                  onClick={() => handleFollow(author.id, author.name)}
                  className={`shrink-0 flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-600 transition-all duration-150 active:scale-95 ${
                    isFollowing
                      ? 'bg-zinc-700/60 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300' :'bg-violet-600 hover:bg-violet-500 text-white'
                  }`}
                >
                  {isFollowing ? (
                    <><BellOff size={9} /> Following</>
                  ) : (
                    <><Bell size={9} /> Follow</>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notification hint */}
      <div className="p-3 rounded-xl border border-cyan-500/20 bg-cyan-500/5 flex items-start gap-2.5">
        <Bell size={13} className="text-cyan-400 mt-0.5 shrink-0" />
        <div>
          <p className="text-xs font-600 text-cyan-300 mb-0.5">Stay in the loop</p>
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            Follow authors to get notified when they publish new prompts.
          </p>
        </div>
      </div>
    </div>
  );
}