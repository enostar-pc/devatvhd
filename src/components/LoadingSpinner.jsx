import React from 'react';
import { Sparkles } from 'lucide-react';

export const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] py-16 text-center select-none">
      <div className="relative w-16 h-16 flex items-center justify-center mb-4">
        {/* Outer glowing pulse ring */}
        <div className="absolute inset-0 rounded-full border-2 border-amber-400/30 animate-ping"></div>
        {/* Rotating gradient spinner */}
        <div className="w-14 h-14 rounded-full border-4 border-transparent border-t-[#FFD700] border-r-[#1B3A8C] animate-spin"></div>
        {/* Center holy cross badge */}
        <div className="absolute inset-0 flex items-center justify-center text-[#FFD700] text-sm font-black drop-shadow">
          ✝
        </div>
      </div>
      <p className="text-xs uppercase tracking-widest font-bold text-slate-500 flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-[#FFD700] animate-pulse" />
        <span>Loading Sacred Broadcast...</span>
      </p>
    </div>
  );
};
