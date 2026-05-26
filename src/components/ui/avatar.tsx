import * as React from 'react';
import { cn } from '@/lib/utils';
import { getInitials } from '@/lib/utils';

interface AvatarProps {
  src?: string | null;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ src, name = '', size = 'md', className }: AvatarProps) {
  const [error, setError] = React.useState(false);
  const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-14 w-14 text-lg' };

  return (
    <div className={cn('relative rounded-full overflow-hidden bg-purple-600/30 flex items-center justify-center', sizes[size], className)}>
      {src && !error ? (
        <img src={src} alt={name} className="h-full w-full object-cover" onError={() => setError(true)} />
      ) : (
        <span className="font-semibold text-purple-300">{getInitials(name)}</span>
      )}
    </div>
  );
}
