import { useUIStore } from '@/store/uiStore';
import { useCallback } from 'react';
export function useToast() {
  const addToast = useUIStore((s) => s.addToast);
  const removeToast = useUIStore((s) => s.removeToast);
  const toast = useCallback(
    (params: { type: 'info' | 'success' | 'warning' | 'error'; title: string; message: string; duration?: number }) => {
      addToast(params);
    }, [addToast]);
  return { toast, removeToast };
}
