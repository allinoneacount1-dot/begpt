import { Link, useLocation } from 'react-router-dom';
import { APP_CONFIG, ROUTES } from '@/config';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { Dropdown, DropdownItem } from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { Menu, Sun, Moon, LogOut, Settings, CreditCard, LayoutDashboard, MessageSquare, ScanSearch } from 'lucide-react';

export function Navbar() {
  const { profile, isAuthenticated, logout } = useAuthStore();
  const { theme, toggleTheme, sidebarOpen, toggleSidebar } = useUIStore();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { to: ROUTES.CHAT, label: 'Chat', icon: MessageSquare },
    { to: ROUTES.SCANNER, label: 'Scanner', icon: ScanSearch },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-white">
            <Menu size={20} />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="gradient-text text-xl font-bold">{APP_CONFIG.APP_NAME}</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                location.pathname === link.to
                  ? 'bg-purple-500/20 text-purple-300'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <link.icon size={16} />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <>
              <Button variant="outline" size="sm" className="hidden sm:flex">
                Connect Wallet
              </Button>
              <Dropdown
                trigger={
                  <div className="cursor-pointer">
                    <Avatar name={profile?.name || 'User'} src={profile?.avatar_url} size="sm" />
                  </div>
                }
              >
                <DropdownItem icon={<LayoutDashboard size={14} />}>
                  <Link to={ROUTES.DASHBOARD} className="flex-1">Dashboard</Link>
                </DropdownItem>
                <DropdownItem icon={<Settings size={14} />}>
                  <Link to={ROUTES.SETTINGS} className="flex-1">Settings</Link>
                </DropdownItem>
                <DropdownItem icon={<CreditCard size={14} />}>
                  <Link to={ROUTES.SUBSCRIPTION} className="flex-1">Subscription</Link>
                </DropdownItem>
                <div className="border-t border-white/5 my-1" />
                <DropdownItem icon={<LogOut size={14} />} onClick={logout}>
                  Logout
                </DropdownItem>
              </Dropdown>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

import { useState } from 'react';
