import React from 'react';
import Topbar from '@/components/Topbar';
import BlogFeedClient from './components/BlogFeedClient';

export default function BlogFeedPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Topbar isAuthenticated={true} notificationCount={4} />
      <div className="pt-16">
        <BlogFeedClient />
      </div>
    </div>
  );
}