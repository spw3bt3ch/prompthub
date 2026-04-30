'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, X, PenLine } from 'lucide-react';
import PostCard from './PostCard';
import FeedSidebar from './FeedSidebar';
import TrendingSidebar from './TrendingSidebar';
import CreatePostModal from './CreatePostModal';
import { allPosts, allTags, Post } from '../data/mockPosts';
import { getSession, getUserPosts, StoredPost } from '@/lib/auth';

function storedPostToPost(sp: StoredPost): Post {
  return {
    id: sp.id,
    title: sp.title,
    excerpt: sp.excerpt,
    author: {
      name: sp.authorName,
      handle: sp.authorHandle,
      avatar: sp.authorName.split(' ').map((w: string) => w[0]).join('').toUpperCase().slice(0, 2),
      gradient: sp.authorGradient,
      followers: '0',
    },
    tags: sp.tags as Post['tags'],
    readTime: `${Math.max(1, Math.ceil(sp.excerpt.split(/\s+/).length / 200))} min read`,
    likes: sp.likes,
    comments: sp.comments,
    bookmarks: sp.bookmarks,
    publishedAt: sp.publishedAt,
    publishedTimestamp: sp.publishedTimestamp,
    featured: sp.featured,
  };
}

export default function BlogFeedClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recent' | 'top' | 'trending'>('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [session, setSession] = useState<{ username: string } | null>(null);

  useEffect(() => {
    const s = getSession();
    setSession(s);
    getUserPosts().then((stored) => {
      setUserPosts(stored.map(storedPostToPost));
    });
  }, []);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handlePostCreated = (sp: StoredPost) => {
    setUserPosts((prev) => [storedPostToPost(sp), ...prev]);
  };

  const allCombinedPosts = useMemo(() => [...userPosts, ...allPosts], [userPosts]);

  const filteredPosts = useMemo(() => {
    let posts = [...allCombinedPosts];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.label.toLowerCase().includes(q))
      );
    }

    if (selectedTags.length > 0) {
      posts = posts.filter((p) =>
        selectedTags.some((st) => p.tags.some((t) => t.label === st))
      );
    }

    if (sortBy === 'top') posts.sort((a, b) => b.likes - a.likes);
    else if (sortBy === 'trending') posts.sort((a, b) => b.comments - a.comments);
    else posts.sort((a, b) => b.publishedTimestamp - a.publishedTimestamp);

    return posts;
  }, [searchQuery, selectedTags, sortBy, allCombinedPosts]);

  return (
    <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 py-8">
      {/* Top search + sort bar */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-lg">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search posts, topics, authors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-zinc-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 text-sm text-white placeholder-zinc-500 outline-none transition-all duration-150"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-zinc-900 border border-zinc-800">
          {(['recent', 'top', 'trending'] as const).map((s) => (
            <button
              key={`sort-${s}`}
              onClick={() => setSortBy(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-600 transition-all duration-150 ${
                sortBy === s
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {/* Create Post button — shown when logged in */}
        {session && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-600 transition-all duration-150 active:scale-95 shrink-0"
          >
            <PenLine size={13} />
            <span className="hidden sm:inline">Create Post</span>
          </button>
        )}

        {/* Mobile filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-all duration-150 ${
            showFilters || selectedTags.length > 0
              ? 'border-violet-500/50 bg-violet-500/10 text-violet-300'
              : 'border-zinc-700 text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <SlidersHorizontal size={13} />
          Filters {selectedTags.length > 0 && `(${selectedTags.length})`}
        </button>
      </div>

      {/* Active tag filters */}
      {selectedTags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="text-xs text-zinc-500">Filtered by:</span>
          {selectedTags.map((tag) => (
            <button
              key={`active-filter-${tag}`}
              onClick={() => toggleTag(tag)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-xs text-violet-300 hover:bg-violet-500/25 transition-all duration-150"
            >
              {tag}
              <X size={10} />
            </button>
          ))}
          <button
            onClick={() => setSelectedTags([])}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors ml-1"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Three-column layout */}
      <div className="flex gap-6 xl:gap-8">
        {/* Left Sidebar — tags/topics */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-56 xl:w-60 shrink-0`}>
          <FeedSidebar
            allTags={allTags}
            selectedTags={selectedTags}
            onToggleTag={toggleTag}
          />
        </aside>

        {/* Main feed */}
        <main className="flex-1 min-w-0">
          {filteredPosts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center mb-4">
                <Search size={20} className="text-zinc-500" />
              </div>
              <p className="font-display text-base font-600 text-white mb-2">No posts match your filters</p>
              <p className="text-sm text-zinc-500 mb-4 max-w-xs">
                Try adjusting your search or removing tag filters to find what you are looking for.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedTags([]); }}
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-300 font-medium transition-all duration-150"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-zinc-500 mb-4">
                Showing <span className="text-zinc-300 font-600 tabular-nums">{filteredPosts.length}</span> posts
              </p>
              {filteredPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </main>

        {/* Right Sidebar — trending + suggested authors */}
        <aside className="hidden xl:block w-64 2xl:w-72 shrink-0">
          <TrendingSidebar />
        </aside>
      </div>

      {/* Create Post Modal */}
      {showCreateModal && (
        <CreatePostModal
          onClose={() => setShowCreateModal(false)}
          onPostCreated={handlePostCreated}
        />
      )}
    </div>
  );
}