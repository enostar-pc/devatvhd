import React, { useEffect, useState } from 'react';
import { useChannel } from '../context/ChannelContext';
import { Phone, MessageCircle } from 'lucide-react';

const getSpecialLiveNotice = () => {
  // Use India Standard Time (Asia/Kolkata) for consistent church broadcast timing
  const istNow = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  );
  const day = istNow.getDay(); // 0 = Sunday, 2 = Tuesday
  const mins = istNow.getHours() * 60 + istNow.getMinutes();

  // Sunday 7:00 AM live window (6:30 AM - 9:00 AM IST)
  if (day === 0 && mins >= 390 && mins <= 540) {
    return "LIVE NOW (Sunday 07:00 AM): Chemparuthivilai - St. Antony's Church LIVE";
  }
  // Rest of Sunday notice
  if (day === 0) {
    return "Every Sunday 07:00 AM: Chemparuthivilai - St. Antony's Church LIVE";
  }
  // Tuesday 6:30 PM Novena Mass window (6:00 PM - 8:30 PM IST)
  if (day === 2 && mins >= 1080 && mins <= 1230) {
    return 'LIVE NOW (Tuesday 06:30 PM): Novena Mass LIVE';
  }
  // Rest of Tuesday notice
  if (day === 2) {
    return 'Every Tuesday 06:30 PM: Novena Mass LIVE';
  }
  return '';
};

export const BroadcastTicker = () => {
  const { config } = useChannel();
  const [specialNotice, setSpecialNotice] = useState(() => getSpecialLiveNotice());

  useEffect(() => {
    const id = setInterval(() => {
      setSpecialNotice(getSpecialLiveNotice());
    }, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const todayStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="relative py-1.5 sm:py-2 px-2.5 sm:px-4 flex items-center border-b border-[#1B3A8C]/50 text-[11px] sm:text-xs font-medium bg-[#081335] text-white overflow-hidden shadow-inner whitespace-nowrap select-none">
      {/* Subtle gold stars overlay */}
      <div className="stars-overlay opacity-25"></div>

      {/* Live Indicator Pill (Fixed, never shrinks) */}
      <div className="relative z-10 flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-red-600 to-red-500 text-white text-[9px] sm:text-[10px] font-black uppercase px-2 sm:px-2.5 py-0.5 rounded-full tracking-wider shrink-0 shadow-md border border-red-400/40">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span> Live 24x7
      </div>

      {/* Marquee Ticker (Single continuous horizontal line) */}
      <div className="overflow-hidden flex-1 min-w-0 relative pl-2.5 sm:pl-3.5 z-10 whitespace-nowrap">
        <div className="ticker-content inline-block whitespace-nowrap tracking-wide text-slate-100 font-medium text-[10px] sm:text-xs">
          {specialNotice && (
            <>
              <strong className="text-red-400 uppercase">{specialNotice}</strong>
              {' | '}
            </>
          )}
          <strong className="text-[#FFD700]">{config.name} 24x7 BROADCAST</strong> | Today: {todayStr} | Prayer Hotline: <span className="text-[#FFD700] font-bold">{config.contact.phone1}</span> | {config.tickerAnnouncement}
        </div>
      </div>

      {/* Quick Contact Right Side (Fixed, never wraps) */}
      <div className="relative z-10 hidden md:flex items-center gap-3.5 text-xs font-semibold pl-4 shrink-0 text-white whitespace-nowrap">
        <a
          href={`tel:${config.contact.phone1.replace(/\s+/g, '')}`}
          className="hover:text-[#FFD700] flex items-center gap-1.5 transition text-slate-200 shrink-0"
        >
          <Phone className="w-3.5 h-3.5 text-[#FFD700]" />
          <span>Prayer Line: <strong className="text-[#FFD700]">{config.contact.phone1}</strong></span>
        </a>
        <span className="text-slate-500">|</span>
        <a
          href={`https://wa.me/${config.contact.whatsapp.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noreferrer"
          className="hover:text-emerald-300 flex items-center gap-1 transition text-emerald-400 font-bold shrink-0"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>

    </div>
  );
};
