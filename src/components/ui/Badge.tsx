import React from 'react';

type BadgeVariant = 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'zinc' | 'blue' | 'pink';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  violet: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
  amber: 'bg-amber-500/15 text-amber-300 border-amber-500/25',
  rose: 'bg-rose-500/15 text-rose-300 border-rose-500/25',
  zinc: 'bg-zinc-700/40 text-zinc-400 border-zinc-700/60',
  blue: 'bg-blue-500/15 text-blue-300 border-blue-500/25',
  pink: 'bg-pink-500/15 text-pink-300 border-pink-500/25',
};

const dotStyles: Record<BadgeVariant, string> = {
  violet: 'bg-violet-400',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  rose: 'bg-rose-400',
  zinc: 'bg-zinc-400',
  blue: 'bg-blue-400',
  pink: 'bg-pink-400',
};

const sizeStyles = {
  xs: 'px-1.5 py-0.5 text-[10px] font-500',
  sm: 'px-2 py-0.5 text-xs font-500',
  md: 'px-2.5 py-1 text-sm font-500',
};

export default function Badge({ children, variant = 'zinc', size = 'sm', className = '', dot = false }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium tracking-wide ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[variant]}`} />}
      {children}
    </span>
  );
}