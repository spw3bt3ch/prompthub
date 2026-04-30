import React from 'react';
import Link from 'next/link';
import { Lock, Heart, MessageCircle, Clock, ArrowRight } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const featuredPosts = [
  {
    id: 'post-feat-001',
    title: 'The Chain-of-Thought Prompting Playbook: 12 Patterns That Actually Work',
    excerpt: 'After testing over 400 variations across GPT-4o and Claude 3.5 Sonnet, I\'ve identified the exact structural patterns that consistently produce better reasoning. The key insight: it\'s not about asking the model to "think step by step" — it\'s about...',
    author: { name: 'Priya Nair', avatar: 'PN', gradient: 'from-violet-500 to-pink-500' },
    tags: [{ label: 'GPT-4o', variant: 'violet' as const }, { label: 'Chain-of-Thought', variant: 'cyan' as const }],
    readTime: '9 min read',
    likes: 847,
    comments: 63,
    publishedAt: '2 hours ago',
    featured: true,
  },
  {
    id: 'post-feat-002',
    title: 'Midjourney v7 Style Reference Parameters: A Complete Field Guide',
    excerpt: 'The new --sref parameter changes everything about how we approach style consistency in Midjourney. Here\'s the complete breakdown of every parameter combination I\'ve tested, with side-by-side comparisons...',
    author: { name: 'Marcus Webb', avatar: 'MW', gradient: 'from-cyan-500 to-blue-500' },
    tags: [{ label: 'Midjourney', variant: 'pink' as const }, { label: 'Image Gen', variant: 'zinc' as const }],
    readTime: '14 min read',
    likes: 612,
    comments: 41,
    publishedAt: '5 hours ago',
    featured: false,
  },
  {
    id: 'post-feat-003',
    title: 'Why Your RAG Prompts Are Failing (And the 3-Part Fix)',
    excerpt: 'Most RAG implementations underperform not because of the retrieval layer — but because the synthesis prompt doesn\'t account for context window position bias. The model pays disproportionate attention to...',
    author: { name: 'Takeshi Yamamoto', avatar: 'TY', gradient: 'from-emerald-500 to-cyan-500' },
    tags: [{ label: 'RAG', variant: 'emerald' as const }, { label: 'Claude 3.5', variant: 'amber' as const }],
    readTime: '11 min read',
    likes: 534,
    comments: 88,
    publishedAt: '1 day ago',
    featured: false,
  },
  {
    id: 'post-feat-004',
    title: 'Prompt Injection Defense: How I Built an LLM Firewall in 200 Lines',
    excerpt: 'After my production chatbot got jailbroken three times in one week, I built a layered defense system using meta-prompting and output validation. Here\'s the architecture, the code, and the 6 attack vectors it blocks...',
    author: { name: 'Amara Osei', avatar: 'AO', gradient: 'from-rose-500 to-amber-500' },
    tags: [{ label: 'Security', variant: 'rose' as const }, { label: 'LLM Ops', variant: 'zinc' as const }],
    readTime: '18 min read',
    likes: 1203,
    comments: 142,
    publishedAt: '2 days ago',
    featured: false,
  },
  {
    id: 'post-feat-005',
    title: 'Structured Output Prompting: Getting JSON Every Time Without Hallucination',
    excerpt: 'The failure mode everyone hits with structured output: the model returns valid JSON structure but hallucinates field values. After 200+ tests, the solution is a combination of schema anchoring and...',
    author: { name: 'Sofia Lindqvist', avatar: 'SL', gradient: 'from-blue-500 to-violet-500' },
    tags: [{ label: 'Structured Output', variant: 'blue' as const }, { label: 'GPT-4o', variant: 'violet' as const }],
    readTime: '7 min read',
    likes: 389,
    comments: 27,
    publishedAt: '3 days ago',
    featured: false,
  },
  {
    id: 'post-feat-006',
    title: 'Stable Diffusion 3.5 Negative Prompts: What Still Works, What Doesn\'t',
    excerpt: 'SD3.5\'s new architecture handles negative prompts fundamentally differently from SDXL. Half of my go-to negative prompt library stopped working. Here\'s what I discovered after 6 weeks of systematic testing...',
    author: { name: 'Kenji Watanabe', avatar: 'KW', gradient: 'from-amber-500 to-orange-500' },
    tags: [{ label: 'Stable Diffusion', variant: 'amber' as const }, { label: 'Image Gen', variant: 'zinc' as const }],
    readTime: '12 min read',
    likes: 276,
    comments: 19,
    publishedAt: '4 days ago',
    featured: false,
  },
];

export default function FeaturedPosts() {
  return (
    <section id="featured" className="py-20">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-600 uppercase tracking-widest text-violet-400 mb-2">Featured Posts</p>
            <h2 className="font-display text-3xl lg:text-4xl font-700 text-white">
              What the community is sharing
            </h2>
            <p className="text-zinc-400 mt-2 text-sm">Register to read full posts and join the conversation.</p>
          </div>
          <Link
            href="/sign-up-login-screen"
            className="hidden sm:flex items-center gap-1.5 text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
          >
            See all posts
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 gap-5">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="group relative card-elevated p-5 hover:border-zinc-700 transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              {/* Author row */}
              <div className="flex items-center gap-2.5 mb-4">
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${post.author.gradient} flex items-center justify-center text-[11px] font-700 text-white shrink-0`}>
                  {post.author.avatar}
                </div>
                <span className="text-sm text-zinc-400 font-medium">{post.author.name}</span>
                <span className="text-zinc-700 text-xs ml-auto">{post.publishedAt}</span>
              </div>

              {/* Title */}
              <h3 className="font-display text-base font-600 text-white leading-snug mb-3 group-hover:text-violet-200 transition-colors">
                {post.title}
              </h3>

              {/* Gated excerpt */}
              <div className="relative mb-4 flex-1">
                <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                {/* Gate overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-12 post-gate-overlay" />
              </div>

              {/* Gate CTA */}
              <Link
                href="/sign-up-login-screen"
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-zinc-700 hover:border-violet-500/50 hover:bg-violet-500/5 text-xs text-zinc-500 hover:text-violet-400 transition-all duration-150 mb-4"
              >
                <Lock size={11} />
                Join PromptHub to read the full post
              </Link>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {post.tags.map((tag) => (
                  <Badge key={`${post.id}-tag-${tag.label}`} variant={tag.variant} size="xs">
                    {tag.label}
                  </Badge>
                ))}
              </div>

              {/* Footer metrics */}
              <div className="flex items-center gap-4 pt-3 border-t border-zinc-800/80">
                <span className="flex items-center gap-1 text-xs text-zinc-500">
                  <Heart size={12} />
                  <span className="tabular-nums">{post.likes.toLocaleString()}</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-500">
                  <MessageCircle size={12} />
                  <span className="tabular-nums">{post.comments}</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-500 ml-auto">
                  <Clock size={11} />
                  {post.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/sign-up-login-screen"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-700 hover:border-violet-500/50 text-sm text-zinc-400 hover:text-violet-300 font-medium transition-all duration-150 hover:bg-violet-500/5"
          >
            <Lock size={13} />
            Join to unlock all 2,847 posts
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}