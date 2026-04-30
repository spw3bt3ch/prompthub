import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { Sparkles, Users, BookOpen, Star } from 'lucide-react';

const stats = [
  { id: 'bp-stat-posts', value: '2,847', label: 'Prompts published' },
  { id: 'bp-stat-members', value: '14,203', label: 'Active members' },
  { id: 'bp-stat-topics', value: '186', label: 'Topic tags' },
];

const testimonial = {
  quote: "PromptHub is the only place where I consistently learn something genuinely new about prompting. The quality of posts here is leagues above Reddit or Twitter threads.",
  author: "Takeshi Yamamoto",
  role: "Senior ML Engineer",
  avatar: "TY",
  gradient: "from-emerald-500 to-cyan-500",
};

export default function AuthBrandPanel() {
  return (
    <div className="w-full relative overflow-hidden bg-zinc-900 border-r border-zinc-800 grid-pattern flex flex-col justify-between p-10 xl:p-14">
      {/* Glow */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-cyan-500/8 rounded-full blur-[80px]" />
      </div>
      <div className="relative z-10">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-14">
          <AppLogo size={36} />
          <span className="font-display text-xl font-700 text-white">PromptHub</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-4xl xl:text-5xl font-800 text-white leading-tight mb-4">
          Where prompt engineers
          <br />
          <span className="text-gradient">share what works.</span>
        </h1>
        <p className="text-zinc-400 text-base leading-relaxed max-w-md mb-10">
          The community platform for generative AI practitioners. Discover techniques, follow experts, and build your reputation.
        </p>

        {/* Feature list */}
        <div className="flex flex-col gap-3 mb-12">
          {[
            { id: 'bp-feat-write', icon: Sparkles, text: 'Write and publish prompt breakdowns' },
            { id: 'bp-feat-follow', icon: Users, text: 'Follow top engineers across every model' },
            { id: 'bp-feat-read', icon: BookOpen, text: 'Access 2,800+ full-length posts' },
          ]?.map((feat) => (
            <div key={feat?.id} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-md bg-violet-500/20 flex items-center justify-center shrink-0">
                <feat.icon size={12} className="text-violet-400" />
              </div>
              <span className="text-sm text-zinc-300">{feat?.text}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6">
          {stats?.map((stat) => (
            <div key={stat?.id}>
              <p className="font-display text-xl font-700 text-white tabular-nums">{stat?.value}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{stat?.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonial */}
      <div className="relative z-10 card-elevated p-5 mt-10">
        <div className="flex items-start gap-1 mb-3">
          {[0,1,2,3,4]?.map((i) => (
            <Star key={`star-${i}`} size={12} className="text-amber-400 fill-amber-400" />
          ))}
        </div>
        <p className="text-sm text-zinc-300 leading-relaxed mb-4 italic">
          "{testimonial?.quote}"
        </p>
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${testimonial?.gradient} flex items-center justify-center text-xs font-700 text-white`}>
            {testimonial?.avatar}
          </div>
          <div>
            <p className="text-xs font-600 text-white">{testimonial?.author}</p>
            <p className="text-xs text-zinc-500">{testimonial?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}