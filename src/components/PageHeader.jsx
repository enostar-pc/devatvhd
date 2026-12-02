import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Sparkles } from 'lucide-react';

export const PageHeader = ({
  badge = "Deva TV HD",
  title,
  tamilTitle,
  subtitle,
  breadcrumbCurrent,
  theme = "royal" // "royal" (Navy to Royal Blue) | "forest" (Forest Green to Emerald)
}) => {
  const isForest = theme === "forest";

  return (
    <div className={`relative pt-10 pb-12 sm:pt-14 sm:pb-16 overflow-hidden text-white ${
      isForest 
        ? "bg-gradient-to-r from-[#0B3D2E] via-[#0e4f3c] to-[#116149] border-b border-[#FFD700]/20" 
        : "bg-gradient-to-r from-[#0B1A4A] via-[#132766] to-[#1B3A8C] border-b border-[#244cae]/40"
    }`}>
      {/* Background stars or lights pattern */}
      <div className={isForest ? "gold-lights-overlay" : "stars-overlay"}></div>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-slate-300 mb-4" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#FFD700] transition flex items-center gap-1 shrink-0">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
          <span className="text-[#FFD700] font-semibold break-words">{breadcrumbCurrent || title}</span>
        </nav>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-[#FFD700]/30 text-[11px] sm:text-xs font-bold text-[#FFD700] tracking-wider uppercase mb-3 shadow-sm max-w-full">
          <Sparkles className="w-3 h-3 text-[#FFD700] shrink-0" />
          <span className="truncate">{badge}</span>
        </div>

        {/* Titles */}
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-white leading-tight break-words">
            {title}
            {tamilTitle && (
              <span className="block text-base sm:text-2xl lg:text-3xl font-bold text-[#FFD700] font-sans mt-1.5 drop-shadow-sm break-words">
                {tamilTitle}
              </span>
            )}
          </h1>
          
          {subtitle && (
            <p className="text-slate-200 text-sm sm:text-base mt-3 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
