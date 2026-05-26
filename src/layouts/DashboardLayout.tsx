import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { ToastContainer } from '@/components/ui/toast';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/lib/utils';

export function DashboardLayout() {
  const { sidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <Sidebar />
      <main
        className={cn(
          'pt-4 pb-8 px-4 lg:px-6 transition-all duration-300 min-h-[calc(100vh-4rem)]',
          sidebarOpen ? 'ml-64' : 'ml-20'
        )}
      >
        <Outlet />
      </main>
      <ToastContainer />
    </div>
  );
}
