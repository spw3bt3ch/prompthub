import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const topics = [
  { id: 'topic-gpt4o', label: 'GPT-4o', postCount: 487, color: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 hover:border-emerald-500/60', textColor: 'text-emerald-300', countColor: 'text-emerald-500' },
  { id: 'topic-claude', label: 'Claude 3.5', postCount: 362, color: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 hover:border-amber-500/60', textColor: 'text-amber-300', countColor: 'text-amber-500' },
  { id: 'topic-midjourney', label: 'Midjourney', postCount: 318, color: 'from-pink-500/20 to-pink-500/5 border-pink-500/30 hover:border-pink-500/60', textColor: 'text-pink-300', countColor: 'text-pink-500' },
  { id: 'topic-sd', label: 'Stable Diffusion', postCount: 274, color: 'from-orange-500/20 to-orange-500/5 border-orange-500/30 hover:border-orange-500/60', textColor: 'text-orange-300', countColor: 'text-orange-500' },
  { id: 'topic-rag', label: 'RAG & Retrieval', postCount: 198, color: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 hover:border-cyan-500/60', textColor: 'text-cyan-300', countColor: 'text-cyan-500' },
  { id: 'topic-agents', label: 'AI Agents', postCount: 241, color: 'from-violet-500/20 to-violet-500/5 border-violet-500/30 hover:border-violet-500/60', textColor: 'text-violet-300', countColor: 'text-violet-500' },
  { id: 'topic-cot', label: 'Chain-of-Thought', postCount: 156, color: 'from-blue-500/20 to-blue-500/5 border-blue-500/30 hover:border-blue-500/60', textColor: 'text-blue-300', countColor: 'text-blue-500' },
  { id: 'topic-finetuning', label: 'Fine-tuning', postCount: 133, color: 'from-rose-500/20 to-rose-500/5 border-rose-500/30 hover:border-rose-500/60', textColor: 'text-rose-300', countColor: 'text-rose-500' },
  { id: 'topic-llmops', label: 'LLM Ops', postCount: 112, color: 'from-zinc-500/20 to-zinc-500/5 border-zinc-500/30 hover:border-zinc-500/60', textColor: 'text-zinc-300', countColor: 'text-zinc-500' },
  { id: 'topic-multimodal', label: 'Multimodal', postCount: 89, color: 'from-teal-500/20 to-teal-500/5 border-teal-500/30 hover:border-teal-500/60', textColor: 'text-teal-300', countColor: 'text-teal-500' },
  { id: 'topic-gemini', label: 'Gemini 2.0', postCount: 76, color: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/30 hover:border-indigo-500/60', textColor: 'text-indigo-300', countColor: 'text-indigo-500' },
  { id: 'topic-safety', label: 'Prompt Safety', postCount: 64, color: 'from-red-500/20 to-red-500/5 border-red-500/30 hover:border-red-500/60', textColor: 'text-red-300', countColor: 'text-red-500' },
];

export default function TopicGrid() {
  return (
    <section className="py-20 bg-zinc-900/30">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-600 uppercase tracking-widest text-cyan-400 mb-2">Browse by Topic</p>
            <h2 className="font-display text-3xl lg:text-4xl font-700 text-white">
              Every model. Every technique.
            </h2>
            <p className="text-zinc-400 mt-2 text-sm">From GPT-4o to Stable Diffusion — find exactly what you need.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 2xl:grid-cols-6 gap-3">
          {topics?.map((topic) => (
            <Link
              key={topic?.id}
              href="/sign-up-login-screen"
              className={`group relative p-4 rounded-xl border bg-gradient-to-b ${topic?.color} transition-all duration-200 hover:-translate-y-0.5`}
            >
              <p className={`font-display text-sm font-600 ${topic?.textColor} mb-1 group-hover:brightness-110 transition-all`}>
                {topic?.label}
              </p>
              <p className={`text-xs tabular-nums font-medium ${topic?.countColor} opacity-80`}>
                {topic?.postCount} posts
              </p>
              <ArrowRight size={12} className={`absolute bottom-3 right-3 ${topic?.textColor} opacity-0 group-hover:opacity-60 transition-opacity`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}