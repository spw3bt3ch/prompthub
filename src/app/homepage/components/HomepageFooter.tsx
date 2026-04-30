import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const footerLinks = [
  { id: 'footer-explore', label: 'Explore', href: '/blog-feed' },
  { id: 'footer-signup', label: 'Sign up', href: '/sign-up-login-screen' },
  { id: 'footer-login', label: 'Login', href: '/sign-up-login-screen' },
];

export default function HomepageFooter() {
  return (
    <footer className="border-t border-zinc-800/60 py-8 bg-zinc-950">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <AppLogo size={24} />
          <span className="font-display text-sm font-600 text-zinc-400">PromptHub</span>
        </div>
        <nav className="flex items-center gap-6">
          {footerLinks?.map((link) => (
            <Link
              key={link?.id}
              href={link?.href}
              className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {link?.label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-zinc-600">
          © 2026 PromptHub. Built for the AI community.
        </p>
        <p className="text-xs text-zinc-600">
          Powered by <span className="text-zinc-400 font-medium">SMI ICT Trainings</span>
        </p>
      </div>
    </footer>
  );
}