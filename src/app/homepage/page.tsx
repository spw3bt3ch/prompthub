import React from 'react';
import Topbar from '@/components/Topbar';
import HeroSection from './components/HeroSection';
import CommunityStats from './components/CommunityStats';
import FeaturedPosts from './components/FeaturedPosts';
import TopicGrid from './components/TopicGrid';
import AuthorSpotlight from './components/AuthorSpotlight';
import JoinCTA from './components/JoinCTA';
import HomepageFooter from './components/HomepageFooter';

export default function HomepagePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Topbar isAuthenticated={false} />
      <main className="pt-16">
        <HeroSection />
        <CommunityStats />
        <FeaturedPosts />
        <TopicGrid />
        <AuthorSpotlight />
        <JoinCTA />
      </main>
      <HomepageFooter />
    </div>
  );
}