'use client';

import React, { useState } from 'react';
import { X, Loader2, PenLine, Tag, Plus } from 'lucide-react';
import { getSession, savePost, getAvatarGradient, StoredPost } from '@/lib/auth';
import { toast } from 'sonner';
import { TagVariant } from '../data/mockPosts';

const TAG_OPTIONS: Array<{ label: string; variant: TagVariant }> = [
  { label: 'GPT-4o', variant: 'violet' },
  { label: 'Claude 3.5', variant: 'amber' },
  { label: 'Midjourney', variant: 'pink' },
  { label: 'Stable Diffusion', variant: 'amber' },
  { label: 'RAG', variant: 'emerald' },
  { label: 'AI Agents', variant: 'violet' },
  { label: 'Chain-of-Thought', variant: 'cyan' },
  { label: 'Fine-tuning', variant: 'rose' },
  { label: 'LLM Ops', variant: 'zinc' },
  { label: 'Image Gen', variant: 'zinc' },
  { label: 'Gemini 2.0', variant: 'blue' },
  { label: 'Security', variant: 'rose' },
  { label: 'Reasoning', variant: 'blue' },
  { label: 'Structured Output', variant: 'blue' },
  { label: 'Prompt Engineering', variant: 'cyan' },
];

interface CreatePostModalProps {
  onClose: () => void;
  onPostCreated: (post: StoredPost) => void;
}

export default function CreatePostModal({ onClose, onPostCreated }: CreatePostModalProps) {
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [selectedTags, setSelectedTags] = useState<Array<{ label: string; variant: TagVariant }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleTag = (tag: { label: string; variant: TagVariant }) => {
    setSelectedTags((prev) => {
      const exists = prev.find((t) => t.label === tag.label);
      if (exists) return prev.filter((t) => t.label !== tag.label);
      if (prev.length >= 4) {
        toast.error('You can select up to 4 tags.');
        return prev;
      }
      return [...prev, tag];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { toast.error('Please add a title.'); return; }
    if (!excerpt.trim()) { toast.error('Please add a description.'); return; }
    if (selectedTags.length === 0) { toast.error('Please select at least one tag.'); return; }

    const session = getSession();
    if (!session) {
      toast.error('You must be logged in to create a post.');
      return;
    }

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));

    const initials = session.username
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const wordCount = excerpt.trim().split(/\s+/).length;
    const readMinutes = Math.max(1, Math.ceil(wordCount / 200));

    const newPost: StoredPost = {
      id: `post_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      title: title.trim(),
      excerpt: excerpt.trim(),
      content: excerpt.trim(),
      authorId: session.userId,
      authorName: session.username,
      authorHandle: `@${session.username.toLowerCase().replace(/\s+/g, '_')}`,
      authorGradient: getAvatarGradient(session.userId),
      tags: selectedTags,
      likes: 0,
      comments: 0,
      bookmarks: 0,
      publishedAt: 'Just now',
      publishedTimestamp: Date.now(),
      featured: false,
    };

    await savePost(newPost);
    setIsSubmitting(false);
    toast.success('Post published!', { description: 'Your post is now visible to the community.' });
    onPostCreated(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-2">
            <PenLine size={18} className="text-violet-400" />
            <h2 className="font-display text-base font-700 text-white">Create a Post</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-all duration-150"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-5 overflow-y-auto">
          {/* Title */}
          <div>
            <label className="block text-sm font-500 text-zinc-300 mb-1.5">
              Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. How I improved my GPT-4o prompts by 40%"
              maxLength={120}
              className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-700 hover:border-zinc-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150"
            />
            <p className="mt-1 text-xs text-zinc-600 text-right">{title.length}/120</p>
          </div>

          {/* Excerpt / Body */}
          <div>
            <label className="block text-sm font-500 text-zinc-300 mb-1.5">
              Content <span className="text-rose-400">*</span>
            </label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Share your prompt engineering insights, tips, or discoveries with the community..."
              rows={6}
              maxLength={1200}
              className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-700 hover:border-zinc-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-150 resize-none"
            />
            <p className="mt-1 text-xs text-zinc-600 text-right">{excerpt.length}/1200</p>
          </div>

          {/* Tags */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <Tag size={13} className="text-zinc-500" />
              <label className="text-sm font-500 text-zinc-300">
                Tags <span className="text-rose-400">*</span>
                <span className="text-zinc-600 font-400 ml-1">(select up to 4)</span>
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((tag) => {
                const isSelected = selectedTags.some((t) => t.label === tag.label);
                return (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-500 border transition-all duration-150 ${
                      isSelected
                        ? 'bg-violet-500/20 border-violet-500/50 text-violet-300'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {isSelected && <Plus size={10} className="rotate-45" />}
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-all duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-600 transition-all duration-150 active:scale-[0.98]"
            >
              {isSubmitting ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                'Publish Post'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
