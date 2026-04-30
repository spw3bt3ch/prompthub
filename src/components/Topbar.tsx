'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { Bell, Menu, X, Sparkles, BookOpen, Users, ChevronDown, LogOut, PenLine } from 'lucide-react';
import { getSession, logoutUser, AuthSession } from '@/lib/auth';
import { toast } from 'sonner';

interface TopbarProps {
  isAuthenticated?: boolean;
  notificationCount?: number;
}

const navItems = [
  { label: 'Explore', href: '/blog-feed', icon: BookOpen },
  { label: 'Community', href: '/homepage#community', icon: Users },
];

export default function Topbar({ isAuthenticated = false, notificationCount = 0 }: TopbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setSession(getSession());
  }, []);

  const handleLogout = () => {
    logoutUser();
    setSession(null);
    setUserMenuOpen(false);
    window.location.href = '/sign-up-login-screen';
  };

  const isLoggedIn = mounted ? !!session : isAuthenticated;
  const displayName = session?.username ?? 'Account';
  const initials = displayName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur-md">
      <div className="max-w-screen-2xl mx-auto h-full px-4 lg:px-8 xl:px-10 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/homepage" className="flex items-center gap-2.5 shrink-0">
          <AppLogo size={32} />
          <span className="font-display text-lg font-700 tracking-tight text-white hidden sm:block">
            PromptHub
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={`nav-${item.label.toLowerCase()}`}
                href={item.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-violet-500/10 text-violet-400'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                }`}
              >
                <item.icon size={15} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <>
              {/* Notifications */}
              <button onClick={() => toast.info('No new notifications')} className="relative p-2 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 transition-all duration-150">
                <Bell size={18} />
                {notificationCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-violet-500 rounded-full text-[10px] font-600 text-white flex items-center justify-center tabular-nums">
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </button>

              {/* User Avatar + Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-zinc-800/60 transition-all duration-150"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-xs font-700 text-white">
                    {initials}
                  </div>
                  <span className="text-sm text-zinc-300 hidden lg:block">{displayName}</span>
                  <ChevronDown size={14} className="text-zinc-500 hidden lg:block" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-zinc-800">
                      <p className="text-sm font-600 text-white truncate">{displayName}</p>
                      <p className="text-xs text-zinc-500 truncate">{session?.email}</p>
                    </div>
                    <Link
                      href="/blog-feed"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all duration-150"
                    >
                      <PenLine size={14} />
                      My Posts
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-400 hover:text-rose-300 hover:bg-zinc-800 transition-all duration-150"
                    >
                      <LogOut size={14} />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                href="/sign-up-login-screen"
                className="hidden sm:block px-3 py-1.5 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors duration-150"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up-login-screen"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-600 transition-all duration-150 active:scale-95"
              >
                <Sparkles size={14} />
                Join free
              </Link>
            </>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 transition-all duration-150"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-zinc-950/98 border-b border-zinc-800 animate-fade-in">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={`mobile-nav-${item.label.toLowerCase()}`}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800/60 transition-all duration-150"
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
            <div className="pt-2 mt-2 border-t border-zinc-800 flex flex-col gap-2">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-rose-400 hover:text-rose-300 transition-colors"
                >
                  <LogOut size={14} />
                  Sign out
                </button>
              ) : (
                <>
                  <Link
                    href="/sign-up-login-screen"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/sign-up-login-screen"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-600 transition-all duration-150"
                  >
                    <Sparkles size={14} />
                    Join free
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}