import { createContext, useCallback, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = crypto.randomUUID();

    setToasts((prev) => [...prev, { id, message, type }]);

    // Remove automaticamente após 3 segundos
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Container de Toasts flutuantes */}
      <div className='z-55 pointer-events-none fixed bottom-5 right-5 flex w-full max-w-sm flex-col gap-2'>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role={toast.type === 'error' ? 'alert' : 'status'}
            className={`animate-in fade-in slide-in-from-bottom-5 pointer-events-auto flex items-center justify-between gap-3 rounded-xl border p-4 shadow-lg duration-300 ${
              toast.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/90 dark:text-emerald-300'
                : toast.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/90 dark:text-rose-300'
                  : 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900 dark:bg-blue-950/90 dark:text-blue-300'
            }`}
          >
            <div className='flex items-center gap-2'>
              {toast.type === 'success' ? (
                <CheckCircle2 size={18} className='shrink-0 text-emerald-500' />
              ) : toast.type === 'error' ? (
                <AlertCircle size={18} className='shrink-0 text-rose-500' />
              ) : (
                <Info size={18} className='shrink-0 text-blue-500' />
              )}

              <span className='text-sm font-medium'>{toast.message}</span>
            </div>

            <button
              type='button'
              onClick={() => removeToast(toast.id)}
              aria-label='Fechar notificação'
              className='text-muted-foreground hover:text-foreground cursor-pointer rounded p-0.5'
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast deve ser usado dentro de um ToastProvider');
  }

  return context;
}
