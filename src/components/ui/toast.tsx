import { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import type { Toast } from '@/types';
import { useUIStore } from '@/store/uiStore';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const colors = {
  success: 'border-green-500/30 bg-green-500/10 text-green-400',
  error: 'border-red-500/30 bg-red-500/10 text-red-400',
  warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400',
  info: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
};

function ToastItem({ toast }: { toast: Toast }) {
  const removeToast = useUIStore((s) => s.removeToast);
  const Icon = icons[toast.type];

  useEffect(() => {
    const timer = setTimeout(() => removeToast(toast.id), toast.duration || 4000);
    return () => clearTimeout(timer);
  }, [toast, removeToast]);

  return (
    <div className={cn('flex items-start gap-3 rounded-xl border p-4 shadow-xl backdrop-blur-xl', colors[toast.type])}>
      <Icon size={20} className="mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="text-sm font-medium">{toast.title}</p>
        <p className="text-xs opacity-80 mt-0.5">{toast.message}</p>
      </div>
      <button onClick={() => removeToast(toast.id)} className="shrink-0 opacity-60 hover:opacity-100">
        <X size={16} />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} />)}
    </div>
  );
}
