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
    <section className="py-16 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full">
            Where to Watch
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mt-3 font-heading">
            Available on All Leading DTH & Cable Networks
          </h2>
          <p className="text-slate-400 text-xs md:text-sm mt-2">
            Tune in to {config.name} directly on your television set through major national satellite and cable operators.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {config.dthPlatforms.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between shadow-sm text-slate-800"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  {getIcon(p.icon)}
                </span>
                <div>
                  <h5 className="font-bold text-slate-800 text-sm">{p.name}</h5>
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">{p.quality}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Channel</span>
                <p className="font-black text-amber-600 text-lg">{p.channelNo}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
