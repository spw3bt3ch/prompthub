import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';
import { Toaster } from 'sonner';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'PromptHub — The Community for Generative AI & Prompt Engineers',
  description:
    'Discover, share, and master AI prompts with a community of prompt engineers and generative AI practitioners. Join thousands of creators on PromptHub.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: 'hsl(240 10% 8%)',
              border: '1px solid hsl(240 5% 14%)',
              color: 'hsl(0 0% 98%)',
              fontFamily: 'DM Sans, sans-serif',
            },
          }}
        />
</body>
    </html>
  );
}