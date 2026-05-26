import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/config';
import { Logo } from '@/components/shared/Logo';
import { Home, ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <Logo size="lg" className="justify-center mb-8" />
        <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
        <h2 className="text-xl text-white mb-2">Page not found</h2>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to={ROUTES.HOME}>
            <Button variant="outline" className="gap-2">
              <Home size={16} />
              Home
            </Button>
          </Link>
          <Link to={ROUTES.DASHBOARD}>
            <Button className="gap-2">
              <ArrowLeft size={16} />
              Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
