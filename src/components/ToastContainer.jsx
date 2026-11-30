import React from 'react';
import { useChannel } from '../context/ChannelContext';
import { CheckCircle2, AlertCircle, Bell } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts } = useChannel();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border-l-4 transition-all duration-300 transform translate-y-0 ${
            toast.type === 'success'
              ? 'border-emerald-500'
              : toast.type === 'error'
              ? 'border-red-500'
              : 'border-amber-500'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
          ) : (
            <Bell className="w-5 h-5 text-amber-400 shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};
