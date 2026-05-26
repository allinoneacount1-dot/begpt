import * as React from 'react';
import { cn } from '@/lib/utils';

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({ trigger, children, align = 'right', className }: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className={cn('relative inline-block', className)} onClick={() => setOpen(!open)}>
      <div className="cursor-pointer">{trigger}</div>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className={cn(
              'absolute z-50 mt-2 w-48 rounded-xl glass-dark border border-white/10 py-2 shadow-xl',
              align === 'right' ? 'right-0' : 'left-0'
            )}
            onClick={() => setOpen(false)}
          >
            {children}
          </div>
        </>
      )}
    </div>
  );
}

interface DropdownItemProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export function DropdownItem({ children, onClick, className, icon }: DropdownItemProps) {
  return (
    <button
      className={cn(
        'flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors',
        className
      )}
      onClick={onClick}
    >
      {icon}
      {children}
    </button>
  );
}
