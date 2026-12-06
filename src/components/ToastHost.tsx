import { AnimatePresence, motion } from 'motion/react';
import { DURATION_ENTER, DURATION_EXIT, EASE_EXIT, EASE_OUT } from '../lib/motion';

export interface ToastItem {
  id: number;
  message: string;
  tone?: 'default' | 'error';
}

interface ToastHostProps {
  toasts: ToastItem[];
}

export function ToastHost({ toasts }: ToastHostProps) {
  return (
    <div className="toast-host" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: DURATION_ENTER, ease: EASE_OUT },
            }}
            exit={{
              opacity: 0,
              y: 8,
              scale: 0.96,
              transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
            }}
            className={`toast-pill ${toast.tone === 'error' ? 'is-error' : ''}`}
          >
            <span className="toast-pill__accent" aria-hidden="true" />
            <span>{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
