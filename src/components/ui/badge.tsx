import * as React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'glow' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        variant === 'default' && 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
        variant === 'success' && 'bg-green-500/20 text-green-300 border border-green-500/30',
        variant === 'warning' && 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
        variant === 'danger' && 'bg-red-500/20 text-red-300 border border-red-500/30',
        variant === 'glow' && 'bg-purple-500/30 text-purple-200 border border-purple-400/40 shadow-lg shadow-purple-500/20',
        variant === 'outline' && 'border border-purple-500/30 bg-transparent text-purple-400',
        className
      )}
    >
      {children}
    </span>
  );
}
