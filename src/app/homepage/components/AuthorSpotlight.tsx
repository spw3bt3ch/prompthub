import React from 'react';
import Link from 'next/link';
import { Users, ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const spotlightAuthors = [
  {
    id: 'author-spotlight-001',
    name: 'Priya Nair',
    handle: '@priya_prompts',
    avatar: 'PN',
    gradient: 'from-violet-500 to-pink-500',
    bio: 'Prompt engineer at Anthropic. Specializes in chain-of-thought and structured reasoning techniques.',
    followers: '3,841',
    posts: 47,
    topTags: ['Chain-of-Thought', 'Claude 3.5', 'Reasoning'],
    tagVariants: ['cyan', 'amber', 'violet'] as const,
    featured: true,
  },
  {
    id: 'author-spotlight-002',
    name: 'Marcus Webb',
    handle: '@marcuswebb_ai',
    avatar: 'MW',
    gradient: 'from-cyan-500 to-blue-500',
    bio: 'AI artist and Midjourney power user. Runs a weekly prompt breakdown newsletter with 12k subscribers.',
    followers: '2,190',
    posts: 63,
    topTags: ['Midjourney', 'Image Gen', 'Aesthetics'],
    tagVariants: ['pink', 'zinc', 'cyan'] as const,
    featured: false,
  },
  {
    id: 'author-spotlight-003',
    name: 'Amara Osei',
    handle: '@amara_llmops',
    avatar: 'AO',
    gradient: 'from-rose-500 to-amber-500',
    bio: 'ML engineer focused on production LLM safety and prompt injection defense. Previously at DeepMind.',
    followers: '4,612',
    posts: 29,
    topTags: ['LLM Ops', 'Security', 'GPT-4o'],
    tagVariants: ['rose', 'zinc', 'violet'] as const,
    featured: false,
  },
];

export default function AuthorSpotlight() {
  return (
    <section id="community" className="py-20">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-600 uppercase tracking-widest text-emerald-400 mb-2">Top Contributors</p>
            <h2 className="font-display text-3xl lg:text-4xl font-700 text-white">
              Learn from the best
            </h2>
            <p className="text-zinc-400 mt-2 text-sm">Follow expert prompt engineers and never miss a technique.</p>
          </div>
          <Link
            href="/sign-up-login-screen"
            className="hidden sm:flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
          >
            Browse all authors
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {spotlightAuthors.map((author) => (
            <div key={author.id} className="card-elevated p-5 hover:border-zinc-700 transition-all duration-200">
              {/* Author header */}
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${author.gradient} flex items-center justify-center text-base font-700 text-white shrink-0`}>
                  {author.avatar}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-600 text-white truncate">{author.name}</p>
                  <p className="text-xs text-zinc-500 truncate">{author.handle}</p>
                </div>
                <Link
                  href="/sign-up-login-screen"
                  className="ml-auto shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-700 hover:border-zinc-500 text-xs text-zinc-400 hover:text-white font-medium transition-all duration-150"
                >
                  <Users size={11} />
                  Follow
                </Link>
              </div>

              {/* Bio */}
              <p className="text-xs text-zinc-400 leading-relaxed mb-4 line-clamp-2">
                {author.bio}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {author.topTags.map((tag, i) => (
                  <Badge key={`${author.id}-tag-${i}`} variant={author.tagVariants[i]} size="xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 pt-3 border-t border-zinc-800/80 text-xs text-zinc-500">
                <span className="tabular-nums">
                  <span className="text-zinc-300 font-600">{author.followers}</span> followers
                </span>
                <span className="tabular-nums">
                  <span className="text-zinc-300 font-600">{author.posts}</span> posts
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}