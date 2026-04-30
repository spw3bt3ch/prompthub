import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';

const perks = [
  { id: 'perk-write', icon: Sparkles, title: 'Write & publish prompts', desc: 'Share your techniques with 14,000+ engineers' },
  { id: 'perk-follow', icon: Zap, title: 'Follow top authors', desc: 'Get notified when your favorite engineers post' },
  { id: 'perk-save', icon: Shield, title: 'Save your favorites', desc: 'Bookmark prompts to your personal library' },
];

export default function JoinCTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/12 rounded-full blur-[100px]" />
      </div>
      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium mb-6">
            <Sparkles size={11} />
            Free forever — no credit card required
          </div>

          <h2 className="font-display text-4xl lg:text-5xl font-800 text-white leading-tight mb-4">
            Ready to level up your{' '}
            <span className="text-gradient">prompting skills?</span>
          </h2>

          <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
            Join 14,200 prompt engineers who share, learn, and build their reputation on PromptHub. Your first post takes 3 minutes.
          </p>

          {/* Perks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {perks?.map((perk) => (
              <div key={perk?.id} className="card-elevated p-4 text-left">
                <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center mb-3">
                  <perk.icon size={15} className="text-violet-400" />
                </div>
                <p className="text-sm font-600 text-white mb-1">{perk?.title}</p>
                <p className="text-xs text-zinc-500 leading-relaxed">{perk?.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/sign-up-login-screen"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-600 text-base transition-all duration-200 active:scale-95 glow-violet"
            >
              Create your free account
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            </Link>
            <Link
              href="/sign-up-login-screen"
              className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Already a member? Sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}