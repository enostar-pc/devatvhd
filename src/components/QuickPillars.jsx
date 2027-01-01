import React from 'react';
import { Link } from 'react-router-dom';
import { useChannel } from '../context/ChannelContext';
import { Church, Calendar, QrCode } from 'lucide-react';
import { getWhatsAppUrl } from './WhatsAppIcon';

export const QuickPillars = () => {
  const { config } = useChannel();

  return (
    <section className="relative -mt-6 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Mass Sponsor (Royal Blue to Navy) */}
        <a
          href={getWhatsAppUrl(config, "Hello Deva TV, I would like to sponsor a Holy Mass / family prayer intention.")}
          target="_blank"
          rel="noreferrer"
          className="bg-white rounded-2xl p-4 md:p-5 border border-[#1B3A8C]/20 shadow-xl card-hover flex items-center gap-4 text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B1A4A] to-[#1B3A8C] text-[#FFD700] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition shadow-md">
            <Church className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm md:text-base leading-tight group-hover:text-[#1B3A8C] transition">
              Mass Sponsor
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">Book family intentions</p>
          </div>
        </a>

        {/* 24x7 Schedule Guide (Royal Navy & Gold) */}
        <Link
          to="/schedule"
          className="bg-white rounded-2xl p-4 md:p-5 border border-[#0B1A4A]/20 shadow-xl card-hover flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-[#0B1A4A] text-[#FFD700] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition shadow-md">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm md:text-base leading-tight group-hover:text-[#0B1A4A] transition">
              Program Schedule
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">24x7 Broadcast timing</p>
          </div>
        </Link>

        {/* UPI Donation (Emerald to Gold Lights) */}
        <Link
          to="/donate"
          className="bg-white rounded-2xl p-4 md:p-5 border border-emerald-500/20 shadow-xl card-hover flex items-center gap-4 group"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#116149] to-emerald-600 text-[#FFD700] flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition shadow-md">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm md:text-base leading-tight group-hover:text-emerald-700 transition">
              UPI Donation
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">Instant scan & support</p>
          </div>
        </Link>

      </div>
    </section>
  );
};
