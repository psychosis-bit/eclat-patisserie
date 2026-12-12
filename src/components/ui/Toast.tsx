import { useToastStore } from '../../stores/toastStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <>
      {children}
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ x: 400, opacity: 0, scale: 0.95 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 400, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed bottom-6 right-6 z-50 min-w-[300px] max-w-md px-5 py-4 rounded-xl shadow-2xl border flex items-start gap-3
              ${toast.type === 'success' 
                ? 'bg-eclat-cream border-eclat-gold/50 text-eclat-dark-chocolate' 
                : toast.type === 'error'
                ? 'bg-eclat-dark-chocolate border-eclat-chocolate/50 text-eclat-cream'
                : toast.type === 'warning'
                ? 'bg-eclat-cream border-eclat-gold/50 text-eclat-dark-chocolate'
                : 'bg-eclat-cream border-eclat-ivory text-eclat-charcoal'
              }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === 'success' && (
                <CheckCircle className="w-5 h-5 text-eclat-gold" />
              )}
              {toast.type === 'error' && (
                <AlertCircle className="w-5 h-5 text-eclat-soft-gold" />
              )}
              {toast.type === 'info' && (
                <Info className="w-5 h-5 text-eclat-gold" />
              )}
              {toast.type === 'warning' && (
                <AlertCircle className="w-5 h-5 text-eclat-gold" />
              )}
            </div>
            <p className="text-sm font-medium leading-relaxed flex-1">{toast.message}</p>
            <button
              onClick={() => useToastStore.getState().removeToast(toast.id)}
              className="flex-shrink-0 text-eclat-chocolate/50 hover:text-eclat-chocolate transition-colors"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}

export function useToast() {
  const { addToast, removeToast } = useToastStore();
  return { toast: addToast, dismiss: removeToast };
}