import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config';
import { useUIStore } from '@/store/uiStore';
import { LayoutDashboard, MessageSquare, ScanSearch, Settings, CreditCard, ChevronLeft, ChevronRight, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';

const navItems = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
  { to: ROUTES.CHAT, label: 'AI Chat', icon: MessageSquare },
  { to: ROUTES.SCANNER, label: 'Scanner', icon: ScanSearch },
  { to: ROUTES.SUBSCRIPTION, label: 'Subscription', icon: CreditCard },
  { to: ROUTES.SETTINGS, label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { sidebarOpen } = useUIStore();
  const { profile } = useAuthStore();
  const location = useLocation();
  const isAdmin = profile?.role === 'admin';

  return (
    <aside
      className={cn(
        'fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] border-r border-white/5 bg-[#0a0a0f]/90 backdrop-blur-xl transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-20'
      )}
    >
      <div className="flex flex-col h-full py-4 px-3">
        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-purple-500/20 text-purple-300 shadow-lg shadow-purple-500/10'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                )}
              >
                <item.icon size={20} className={active ? 'text-purple-400' : ''} />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
          {isAdmin && sidebarOpen && (
            <>
              <div className="border-t border-white/5 my-4" />
              <Link
                to={ROUTES.ADMIN}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  location.pathname.startsWith(ROUTES.ADMIN)
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                )}
              >
                <Shield size={20} />
                <span>Admin Panel</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </aside>
  );
}
