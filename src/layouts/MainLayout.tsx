import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ToastContainer } from '@/components/ui/toast';
import { NeuralBackground } from '@/components/shared/NeuralBackground';
import { CursorGlow } from '@/components/shared/CursorGlow';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <NeuralBackground />
      <CursorGlow />
      <div className="relative z-10">
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ToastContainer />
    </div>
  );
}
