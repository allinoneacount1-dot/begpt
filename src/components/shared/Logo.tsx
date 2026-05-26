import { APP_CONFIG } from '@/config';
import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 'md', showText = true, className }: LogoProps) {
  const sizes = { sm: 'h-8 w-8', md: 'h-10 w-10', lg: 'h-14 w-14' };
  const textSizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-3xl' };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className={cn('rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/25', sizes[size])}>
        <span className="text-white font-bold" style={{ fontSize: size === 'lg' ? 24 : size === 'md' ? 18 : 14 }}>B</span>
      </div>
      {showText && <span className={cn('gradient-text font-bold', textSizes[size])}>{APP_CONFIG.APP_NAME}</span>}
    </div>
  );
}
