import React from 'react';
import { useChannel } from '../context/ChannelContext';
import { Tv, Wifi, Cast } from 'lucide-react';

export const DthSection = () => {
  const { config } = useChannel();

  const getIcon = (icon) => {
    if (icon === 'Wifi') return <Wifi className="w-5 h-5" />;
    if (icon === 'Cast') return <Cast className="w-5 h-5" />;
    return <Tv className="w-5 h-5" />;
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full">
            Where to Watch
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mt-3 font-heading leading-snug">
            Available on All Leading DTH & Cable Networks
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm md:text-base mt-2 leading-relaxed">
            Tune in to {config.name} directly on your television set through major national satellite, smart TV, and cable operators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {config.dthPlatforms.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 flex flex-col justify-between shadow-md hover:shadow-xl transition-shadow text-slate-800 min-w-0"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  {getIcon(p.icon)}
                </span>
                <div className="min-w-0 flex-1">
                  <h5 className="font-bold text-slate-900 text-sm sm:text-base leading-snug break-words">
                    {p.name}
                  </h5>
                  <span className="inline-block mt-1 text-[10px] sm:text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase font-semibold tracking-wide">
                    {p.quality}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500 shrink-0">
                  Channel
                </span>
                <p className="font-black text-amber-600 text-sm sm:text-base md:text-lg text-right break-words leading-tight">
                  {p.channelNo}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
