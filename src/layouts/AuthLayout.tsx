import { Outlet } from 'react-router-dom';
import { NeuralBackground } from '@/components/shared/NeuralBackground';
import { CursorGlow } from '@/components/shared/CursorGlow';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
      <NeuralBackground />
      <CursorGlow />
      <div className="relative z-10 w-full max-w-md px-4">
        <Outlet />
      </div>
    </div>
  );
}
