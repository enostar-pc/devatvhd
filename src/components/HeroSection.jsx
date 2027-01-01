import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useChannel } from '../context/ChannelContext';
import { HlsPlayer } from './HlsPlayer';
import { Crown, Volume2, Share2, Clock, Sparkles, Smartphone } from 'lucide-react';
import { WhatsAppIcon, getWhatsAppUrl } from './WhatsAppIcon';
import { filterScheduleByDay, getIstDate, getIstDayName, parseTimeToMinutes } from '../utils/schedule';

export const HeroSection = () => {
  const { config, showToast } = useChannel();

  // Find current and up next program based on IST clock & day of week
  const { currentProgram, nextProgram } = useMemo(() => {
    const todaySchedule = filterScheduleByDay(config.schedule, getIstDayName());
    if (!todaySchedule || todaySchedule.length === 0) {
      return { currentProgram: { title: "Deva TV HD", time: "24x7" }, nextProgram: { title: "Live", time: "" } };
    }

    const istNow = getIstDate();
    const currentMins = istNow.getHours() * 60 + istNow.getMinutes();

    let activeIdx = 0;
    for (let i = 0; i < todaySchedule.length; i++) {
      if (parseTimeToMinutes(todaySchedule[i].time) <= currentMins) {
        activeIdx = i;
      } else {
        break;
      }
    }

    const nextIdx = (activeIdx + 1) % todaySchedule.length;
    return {
      currentProgram: todaySchedule[activeIdx],
      nextProgram: todaySchedule[nextIdx]
    };
  }, [config.schedule]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Live stream link copied to clipboard!', 'success');
    }
  };

  return (
    <section id="live-tv" className="relative bg-gradient-to-br from-[#0B1A4A] via-[#12245c] to-[#1B3A8C] pt-8 pb-16 overflow-hidden text-white">
      {/* Celestial Gold Stars Pattern Overlay */}
      <div className="stars-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 text-red-300 border border-red-400/40 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span> Live Global Broadcast
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
              Watch <span className="text-[#FFD700] drop-shadow-sm">{config.name}</span> Live
            </h1>
            <p className="text-slate-200 text-sm md:text-base mt-2 max-w-2xl leading-relaxed">
              {config.shortDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getWhatsAppUrl(config, "Hello Deva TV, I would like to sponsor Today's Holy Mass.")}
              target="_blank"
              rel="noreferrer"
              className="btn-gold text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 shadow-lg"
            >
              <Crown className="w-4 h-4 text-white" /> Sponsor Today's Mass
              <WhatsAppIcon className="w-3.5 h-3.5" />
            </a>
            {config.social?.playStore && (
              <a
                href={config.social.playStore}
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition shadow-md backdrop-blur-sm"
                title="Download Deva TV App on Google Play"
              >
                <Smartphone className="w-4 h-4 text-emerald-300" /> Android App
              </a>
            )}
          </div>
        </div>

        {/* Live Player Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Video Screen */}
          <div className="lg:col-span-8 bg-[#07112d] rounded-2xl p-2.5 sm:p-3 border border-[#244cae]/50 shadow-2xl">
            {/* Direct HLS Video Player Display */}
            <div className="rounded-xl overflow-hidden bg-black border border-white/10">
              <HlsPlayer
                streamUrl={config.hlsStream.token}
                title={`${config.name} 24x7 Live HD Broadcast`}
              />
            </div>

            {/* Video Meta Bar */}
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 mt-2 bg-[#09163b]/70 rounded-b-xl">
              <div className="flex items-center gap-3">
                <span className="pulse-live text-xs font-bold text-red-400 bg-red-950/80 px-3 py-1 rounded-full border border-red-700 shrink-0">
                  <span className="pulse-dot"></span> ON AIR
                </span>
                <div>
                  <h3 className="font-bold text-white text-sm md:text-base line-clamp-1" title={`${currentProgram.title} (${currentProgram.tamilTitle})`}>
                    {currentProgram.title} ({currentProgram.tamilTitle})
                  </h3>
                  <p className="text-xs text-slate-300">
                    {currentProgram.time} • {currentProgram.category} • DEVA TV 24x7 Satellite Feed
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  onClick={() => showToast('Audio volume maximized!', 'info')}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-xs transition border border-white/10"
                  title="Audio Control"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-xs flex items-center gap-1.5 transition border border-white/10"
                >
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Program Guide & Hotline */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Program Timeline (Forest Green to Emerald with Gold Accents) */}
            <div className="bg-gradient-to-br from-[#0B3D2E] to-[#116149] rounded-2xl p-5 border border-[#FFD700]/30 shadow-2xl relative overflow-hidden text-white">
              <div className="gold-lights-overlay"></div>
              
              <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/15">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFD700] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Program Guide
                </span>
                <Link to="/schedule" className="text-xs text-slate-200 hover:text-white underline">
                  View Full Schedule
                </Link>
              </div>
              
              <div className="relative z-10 mt-4 space-y-3">
                <div className="p-3 rounded-xl bg-white/10 border border-[#FFD700]/40 backdrop-blur-xs">
                  <span className="text-[10px] font-black uppercase text-[#FFD700] tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#FFD700]" /> Currently Streaming
                  </span>
                  <h4 className="font-bold text-white text-sm mt-0.5">{currentProgram.title}</h4>
                  <p className="text-xs text-slate-200 mt-1">{currentProgram.host} • {currentProgram.duration}</p>
                </div>

                <div className="p-3 rounded-xl bg-black/25 border border-white/10">
                  <span className="text-[10px] font-bold uppercase text-emerald-200 tracking-wider">Up Next at {nextProgram.time}</span>
                  <h4 className="font-bold text-slate-100 text-sm mt-0.5">{nextProgram.title}</h4>
                  <p className="text-xs text-slate-300 mt-1">{nextProgram.tamilTitle}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
