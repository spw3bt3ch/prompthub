import React from 'react';
import { FileText, Users, Tag, TrendingUp } from 'lucide-react';

const stats = [
  { id: 'stat-posts', icon: FileText, value: '2,847', label: 'Posts published', color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { id: 'stat-members', icon: Users, value: '14,203', label: 'Active members', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { id: 'stat-topics', icon: Tag, value: '186', label: 'Topic tags', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { id: 'stat-posts-week', icon: TrendingUp, value: '312', label: 'Posts this week', color: 'text-amber-400', bg: 'bg-amber-500/10' },
];

export default function CommunityStats() {
  return (
    <section className="py-12 border-y border-zinc-800/60 bg-zinc-900/40">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats?.map((stat) => (
            <div key={stat?.id} className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl ${stat?.bg} flex items-center justify-center shrink-0`}>
                <stat.icon size={18} className={stat?.color} />
              </div>
              <div>
                <p className={`text-2xl font-display font-700 tabular-nums ${stat?.color}`}>{stat?.value}</p>
                <p className="text-xs text-zinc-500 font-medium mt-0.5">{stat?.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}