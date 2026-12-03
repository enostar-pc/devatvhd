import React from 'react';
import { Link } from 'react-router-dom';
import { useChannel } from '../context/ChannelContext';
import { AnimatedLogo } from './AnimatedLogo';
import { Youtube, Facebook, Instagram, MessageCircle, Phone, Smartphone } from 'lucide-react';

export const Footer = () => {
  const { config } = useChannel();

  return (
    <footer className="bg-gradient-to-br from-[#0B1A4A] via-[#0f235b] to-[#1B3A8C] text-slate-200 pt-16 pb-12 border-t border-[#244cae]/40 relative overflow-hidden shadow-2xl">
      {/* Celestial Gold Stars Pattern Overlay */}
      <div className="stars-overlay opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AnimatedLogo
                mode={config.animatedLogo?.enabled ? config.animatedLogo.mode : 'fallback'}
                sequenceConfig={config.animatedLogo?.sequence}
                singleImageSrc={config.animatedLogo?.singleFile}
                videoSrc={config.animatedLogo?.videoFile}
                className="h-14 sm:h-16 w-auto max-w-[150px] object-contain drop-shadow-md"
                alt={config.name}
              />
              <span className="font-black text-2xl text-white font-heading">{config.name}</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {config.shortDesc}
            </p>
            <div className="flex items-center gap-3 text-slate-300 text-sm pt-2">
              <a
                href={config.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-red-600 hover:text-white flex items-center justify-center transition border border-white/10"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-blue-600 hover:text-white flex items-center justify-center transition border border-white/10"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-pink-600 hover:text-white flex items-center justify-center transition border border-white/10"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${config.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition border border-white/10 text-emerald-400"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
            {config.social?.playStore && (
              <a
                href={config.social.playStore}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 mt-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition shadow-sm"
                title="Download Deva TV HD App on Google Play"
              >
                <Smartphone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Get Deva TV on Google Play</span>
              </a>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-[#FFD700] text-sm uppercase tracking-wider mb-4 font-heading">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/live-tv" className="hover:text-[#FFD700] transition">24x7 Live Stream</Link></li>
              <li><Link to="/schedule" className="hover:text-[#FFD700] transition">Daily Program Guide</Link></li>
              <li><Link to="/services" className="hover:text-[#FFD700] transition">Mass & Rosary Sponsoring</Link></li>
              <li><Link to="/prayer-request" className="hover:text-emerald-300 transition text-emerald-300 font-semibold">Submit Prayer Intentions</Link></li>
              <li><Link to="/shows" className="hover:text-[#FFD700] transition">Video on Demand Archive</Link></li>
              <li><Link to="/dth" className="hover:text-[#FFD700] transition">Cable TV & DTH Tuning</Link></li>
            </ul>
          </div>

          {/* Sacred Services */}
          <div>
            <h4 className="font-bold text-[#FFD700] text-sm uppercase tracking-wider mb-4 font-heading">
              Sacred Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/services" className="hover:text-[#FFD700] transition">Church Feast Live Telecast</Link></li>
              <li><Link to="/services" className="hover:text-[#FFD700] transition">Daily Holy Mass Sponsor</Link></li>
              <li><Link to="/services" className="hover:text-[#FFD700] transition">Birthday Wishes on TV</Link></li>
              <li><Link to="/services" className="hover:text-[#FFD700] transition">Wedding Anniversary Blessings</Link></li>
              <li><Link to="/services" className="hover:text-[#FFD700] transition">Remembrance (Ninaivu Anjali)</Link></li>
              <li><Link to="/donate" className="hover:text-[#FFD700] transition">Become a Channel Partner</Link></li>
            </ul>
          </div>

          {/* 24x7 Prayer Desk (Forest Green to Emerald with Gold Lights) */}
          <div>
            <h4 className="font-bold text-[#FFD700] text-sm uppercase tracking-wider mb-4 font-heading">
              24x7 Prayer Desk
            </h4>
            <p className="text-xs text-slate-200 mb-3">Call our intercessory team anytime for urgent prayers and blessings.</p>
            
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0B3D2E] to-[#116149] border border-[#FFD700]/30 shadow-xl relative overflow-hidden">
              <div className="gold-lights-overlay"></div>
              <div className="relative z-10">
                <span className="text-[10px] text-[#FFD700] uppercase font-black tracking-widest flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#FFD700]" /> Toll Free / Direct Line
                </span>
                <p className="text-lg font-black text-white mt-1">{config.contact.phone1}</p>
                <p className="text-xs text-emerald-200 mt-1">{config.contact.email}</p>
              </div>
            </div>

            <a
              href={config.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="mt-3 p-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center gap-3 transition group"
              title="Scan or open @deva_tv_hd on Instagram"
            >
              <div className="w-14 h-14 bg-white rounded-xl p-1 shrink-0 shadow">
                <img
                  src={config.social.instagramQr}
                  alt="Deva TV HD Instagram QR Code"
                  className="w-full h-full object-contain rounded-lg"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-300 flex items-center gap-1">
                  <Instagram className="w-3 h-3" /> Follow on Instagram
                </span>
                <p className="text-xs font-bold text-white truncate group-hover:text-[#FFD700] transition mt-0.5">
                  @deva_tv_hd
                </p>
                <p className="text-[10px] text-slate-300 mt-0.5">Scan QR or Tap to Open</p>
              </div>
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-4">
          <p>&copy; 2026 {config.name} Broadcasting Trust. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
            <Link to="/about" className="hover:text-[#FFD700]">Privacy Policy</Link>
            <span>•</span>
            <Link to="/about" className="hover:text-[#FFD700]">Terms of Broadcast</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-[#FFD700]">Studio Locations</Link>
            <span>•</span>
            <Link to="/admin" className="hover:text-[#FFD700]">Admin</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
