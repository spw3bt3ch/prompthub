'use client';

import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, Clock, MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '@/components/ui/Badge';
import type { Post } from '../data/mockPosts';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount((c) => (newLiked ? c + 1 : c - 1));
    if (newLiked) {
      // TODO: Connect to POST /api/posts/:id/like
      toast.success('Post liked', { duration: 2000 });
    }
  };

  const handleBookmark = () => {
    const newBookmarked = !bookmarked;
    setBookmarked(newBookmarked);
    // TODO: Connect to POST /api/posts/:id/bookmark
    toast.success(newBookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks', { duration: 2000 });
  };

  const handleShare = () => {
    // TODO: Connect to share API or copy link logic
    navigator.clipboard.writeText(`https://prompthub.dev/posts/${post.id}`).then(() => {
      toast.success('Link copied to clipboard', { duration: 2000 });
    });
  };

  return (
    <article className="group card-elevated p-5 hover:border-zinc-700 transition-all duration-200 hover:-translate-y-px">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        {/* Author avatar */}
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${post.author.gradient} flex items-center justify-center text-xs font-700 text-white shrink-0 mt-0.5`}>
          {post.author.avatar}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-600 text-white">{post.author.name}</span>
            <span className="text-xs text-zinc-600">{post.author.handle}</span>
            <span className="text-zinc-700 text-xs">·</span>
            <span className="text-xs text-zinc-500">{post.publishedAt}</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Clock size={10} className="text-zinc-600" />
            <span className="text-xs text-zinc-600">{post.readTime}</span>
          </div>
        </div>

        {/* More menu */}
        <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 transition-all duration-150 shrink-0">
          <MoreHorizontal size={15} />
        </button>
      </div>

      {/* Title */}
      <h2 className="font-display text-base font-600 text-white leading-snug mb-2.5 group-hover:text-violet-200 transition-colors cursor-pointer">
        {post.title}
      </h2>

      {/* Excerpt */}
      <p className="text-sm text-zinc-400 leading-relaxed mb-4 line-clamp-2">
        {post.excerpt}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {post.tags.map((tag) => (
          <Badge key={`${post.id}-tag-${tag.label}`} variant={tag.variant} size="xs">
            {tag.label}
          </Badge>
        ))}
      </div>

      {/* Action bar */}
      <div className="flex items-center gap-1 pt-3 border-t border-zinc-800/80">
        {/* Like */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 active:scale-95 ${
            liked
              ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30' :'text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10'
          }`}
        >
          <Heart size={13} className={liked ? 'fill-rose-400' : ''} />
          <span className="tabular-nums">{likeCount.toLocaleString()}</span>
        </button>

        {/* Comment */}
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-150">
          <MessageCircle size={13} />
          <span className="tabular-nums">{post.comments}</span>
        </button>

        {/* Bookmark */}
        <button
          onClick={handleBookmark}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 active:scale-95 ${
            bookmarked
              ? 'bg-violet-500/15 text-violet-400 border border-violet-500/30'
              : 'text-zinc-500 hover:text-violet-400 hover:bg-violet-500/10'
          }`}
        >
          <Bookmark size={13} className={bookmarked ? 'fill-violet-400' : ''} />
          <span className="tabular-nums">{post.bookmarks}</span>
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          className="ml-auto flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-zinc-500 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-150"
        >
          <Share2 size={13} />
          Share
        </button>
      </div>
    </article>
  );
}