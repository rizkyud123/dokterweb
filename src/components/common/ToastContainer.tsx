import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  CreditCard, 
  UserCheck 
} from 'lucide-react';

export interface ToastItem {
  id: string;
  title: string;
  description: string;
  type: 'lead' | 'invoice' | 'service' | 'info' | 'success';
  timestamp?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <aside aria-label="Notifikasi Real-time" className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Bell;
          let iconBg = 'bg-sky-500 text-white';
          let borderAccent = 'border-sky-300 dark:border-sky-700';

          if (toast.type === 'lead') {
            Icon = UserCheck;
            iconBg = 'bg-yellow-400 text-slate-950 font-black';
            borderAccent = 'border-yellow-400 dark:border-yellow-500';
          } else if (toast.type === 'invoice') {
            Icon = CreditCard;
            iconBg = 'bg-emerald-500 text-white';
            borderAccent = 'border-emerald-400 dark:border-emerald-600';
          } else if (toast.type === 'service') {
            Icon = Sparkles;
            iconBg = 'bg-blue-500 text-white';
            borderAccent = 'border-blue-400 dark:border-blue-600';
          } else if (toast.type === 'success') {
            Icon = CheckCircle2;
            iconBg = 'bg-teal-500 text-white';
            borderAccent = 'border-teal-400 dark:border-teal-600';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, x: -50 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`pointer-events-auto p-4 rounded-2xl bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xl shadow-slate-900/15 dark:shadow-black/50 border ${borderAccent} flex items-start gap-3 relative overflow-hidden backdrop-blur-md`}
            >
              {/* Pulsing indicator dot */}
              <div className={`p-2.5 rounded-xl ${iconBg} shrink-0 shadow-xs`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0 pr-6">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-xs font-extrabold tracking-tight truncate">
                    {toast.title}
                  </span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                </div>
                
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {toast.description}
                </p>

                {toast.actionLabel && toast.onAction && (
                  <button
                    onClick={() => {
                      toast.onAction?.();
                      onDismiss(toast.id);
                    }}
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-yellow-400 hover:text-sky-700 dark:hover:text-yellow-300 transition-colors cursor-pointer"
                  >
                    <span>{toast.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Close Button */}
              <button
                onClick={() => onDismiss(toast.id)}
                className="absolute top-3 right-3 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Tutup notifikasi"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </aside>
  );
};
