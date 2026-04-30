import React from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden grid-pattern">
      {/* Radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[100px]" />
      </div>
      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 py-24 text-center">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium mb-8">
          <Zap size={11} className="text-violet-400" />
          The home for prompt engineers
          <span className="w-1 h-1 rounded-full bg-violet-400" />
          <span className="text-violet-400 font-600">14,200+ members</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-800 leading-[1.05] tracking-tight mb-6 max-w-5xl mx-auto">
          Master the art of{' '}
          <span className="text-gradient">AI prompting</span>
          {' '}together
        </h1>

        {/* Subheadline */}
        <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          PromptHub is where prompt engineers share techniques, discover what works across GPT-4o, Claude, Midjourney, and every model that matters — and build their reputation.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
          <Link
            href="/sign-up-login-screen"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-600 text-base transition-all duration-200 active:scale-95 glow-violet"
          >
            Start writing for free
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-150" />
          </Link>
          <Link
            href="/blog-feed"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-700 hover:border-zinc-600 text-zinc-300 hover:text-white font-medium text-base transition-all duration-200 hover:bg-zinc-800/40"
          >
            Browse posts
          </Link>
        </div>

        {/* Social proof strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-zinc-500">
          {[
            { icon: Star, text: '4.9 avg post rating' },
            { text: '2,400+ prompts published' },
            { text: 'No paywalls — free forever' },
          ]?.map((item, i) => (
            <span key={`proof-${i}`} className="flex items-center gap-1.5">
              {item?.icon && <item.icon size={13} className="text-amber-400" />}
              {item?.text}
            </span>
          ))}
        </div>
      </div>
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />
    </section>
  );
}