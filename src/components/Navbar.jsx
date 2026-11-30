import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useChannel } from '../context/ChannelContext';
import { AnimatedLogo } from './AnimatedLogo';
import {
  HeartHandshake,
  Menu,
  X,
  Calendar,
  Church,
  HandHeart,
  PlayCircle,
  Phone,
  MessageCircle,
  Sparkles
} from 'lucide-react';

export const Navbar = () => {
  const { config } = useChannel();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavLinkClass = ({ isActive }) =>
    `px-2 xl:px-2.5 2xl:px-3 py-1.5 xl:py-2 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
      isActive
        ? 'text-[#FFD700] bg-white/20 shadow-md font-bold border border-[#FFD700]/50'
        : 'text-slate-100 hover:text-[#FFD700] hover:bg-white/10'
    }`;

  const getLiveTvClass = ({ isActive }) =>
    `px-2.5 xl:px-3 py-1.5 xl:py-2 rounded-xl transition flex items-center gap-1.5 shadow-md font-bold whitespace-nowrap shrink-0 ${
      isActive
        ? 'bg-red-600 text-white border border-red-300 ring-2 ring-red-400/40'
        : 'text-white bg-red-600/90 hover:bg-red-600 border border-red-400/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#0B1A4A] via-[#132766] to-[#1B3A8C] border-b border-[#244cae]/40 shadow-2xl">
      {/* Gold stars background pattern */}
      <div className="stars-overlay"></div>

      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-16 sm:h-20 xl:h-24 gap-2 sm:gap-4 flex-nowrap">
          
          {/* Brand & Animated Logo (Zero extra background, auto-scales smoothly from mobile to 4K displays) */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 xl:gap-4 group shrink-0 py-1" title="Deva TV Home">
            <AnimatedLogo
              mode={config.animatedLogo?.enabled ? config.animatedLogo.mode : 'fallback'}
              sequenceConfig={config.animatedLogo?.sequence}
              singleImageSrc={config.animatedLogo?.singleFile}
              videoSrc={config.animatedLogo?.videoFile}
              className="h-11 sm:h-14 md:h-16 xl:h-20 w-auto max-w-[110px] sm:max-w-[145px] md:max-w-[165px] xl:max-w-[195px] object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-lg"
              alt={config.name}
            />
            
            {/* Brand Title & Tagline - dynamically sized per breakpoint */}
            <div className="hidden sm:block shrink-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-black text-lg sm:text-2xl xl:text-3xl text-white tracking-wider font-heading leading-none drop-shadow-md whitespace-nowrap">
                  {config.name}
                </span>
                <span className="bg-gradient-to-r from-red-600 to-red-500 text-[8px] sm:text-[9px] md:text-[10px] font-black uppercase text-white px-1.5 sm:px-2 py-0.5 rounded-full tracking-widest animate-pulse shadow-md border border-red-300/40 shrink-0">
                  LIVE
                </span>
              </div>
              <p className="text-[10px] xl:text-xs text-[#FFD700] font-medium tracking-wide mt-0.5 sm:mt-1 drop-shadow-xs hidden xl:block whitespace-nowrap">
                {config.tamilTagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation (Fluid spacing and text sizing across laptops, desktops & ultra-wide displays) */}
          <nav className="hidden lg:flex items-center flex-nowrap gap-1 xl:gap-2 2xl:gap-3 text-xs xl:text-xs 2xl:text-sm font-semibold text-white">
            <NavLink to="/live-tv" className={getLiveTvClass}>
              <span className="pulse-dot"></span> Live TV
            </NavLink>
            <NavLink to="/schedule" className={getNavLinkClass}>
              <Calendar className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#FFD700]" /> Schedule
            </NavLink>
            <NavLink to="/services" className={getNavLinkClass}>
              <Church className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#FFD700]" /> Services & Mass
            </NavLink>
            <NavLink to="/prayer-request" className={getNavLinkClass}>
              <HandHeart className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-emerald-400" /> Prayer Request
            </NavLink>
            <NavLink to="/shows" className={getNavLinkClass}>
              <PlayCircle className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#FFD700]" /> Shows
            </NavLink>
            <NavLink to="/about" className={getNavLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={getNavLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Action Items (Responsive buttons and icons) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 flex-nowrap">
            
            {/* Quick Hotline Pill (Visible on laptops & desktop monitors) */}
            <a
              href={`tel:${config.contact.phone1.replace(/\s+/g, '')}`}
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#0B3D2E] to-[#116149] border border-[#FFD700]/30 text-xs text-white hover:border-[#FFD700] transition shadow-md whitespace-nowrap shrink-0"
              title="Call Deva TV Hotline"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFD700]" />
              <span className="font-bold">{config.contact.phone1}</span>
            </a>

            {/* Donate Golden CTA Button */}
            <Link
              to="/donate"
              className="btn-gold font-black text-xs uppercase tracking-wider py-2 sm:py-2.5 px-4 sm:px-5 rounded-xl flex items-center gap-1.5 sm:gap-2 shadow-xl whitespace-nowrap shrink-0"
            >
              <HeartHandshake className="w-4 h-4 text-white" />
              <span className="text-white font-bold">Donate</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 sm:p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition shrink-0"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-gradient-to-b from-[#0B1A4A] to-[#1B3A8C] border-t border-white/10 px-5 pt-3 pb-6 space-y-2.5 shadow-2xl relative z-50">
          <div className="pb-2 border-b border-white/10">
            <span className="text-[10px] uppercase font-bold text-[#FFD700] tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Navigation Menu
            </span>
          </div>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/live-tv"
            className="flex items-center gap-2 py-2 text-white font-bold border-b border-white/10"
          >
            <span className="pulse-dot"></span> Live TV Broadcast
          </Link>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/schedule"
            className="flex items-center gap-2 py-2 text-slate-100 hover:text-[#FFD700] border-b border-white/10 text-sm font-semibold"
          >
            <Calendar className="w-4 h-4 text-[#FFD700]" /> Daily Program Guide
          </Link>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/services"
            className="flex items-center gap-2 py-2 text-slate-100 hover:text-[#FFD700] border-b border-white/10 text-sm font-semibold"
          >
            <Church className="w-4 h-4 text-[#FFD700]" /> Online Mass & Devotional Sponsoring
          </Link>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/prayer-request"
            className="flex items-center gap-2 py-2 text-emerald-300 hover:text-white border-b border-white/10 text-sm font-semibold"
          >
            <HandHeart className="w-4 h-4 text-emerald-400" /> Submit Prayer Request
          </Link>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/shows"
            className="flex items-center gap-2 py-2 text-slate-100 hover:text-[#FFD700] border-b border-white/10 text-sm font-semibold"
          >
            <PlayCircle className="w-4 h-4 text-[#FFD700]" /> Featured Shows & Bible Stories
          </Link>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/about"
            className="block py-2 text-slate-100 hover:text-[#FFD700] border-b border-white/10 text-sm font-semibold"
          >
            About Deva TV
          </Link>
          <Link
            onClick={() => setIsMobileMenuOpen(false)}
            to="/contact"
            className="block py-2 text-slate-100 hover:text-[#FFD700] border-b border-white/10 text-sm font-semibold"
          >
            Contact & Studios
          </Link>

          {/* Mobile Buttons */}
          <div className="pt-3 flex flex-col gap-2">
            <Link
              onClick={() => setIsMobileMenuOpen(false)}
              to="/donate"
              className="btn-gold w-full py-2.5 px-4 rounded-xl text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md uppercase"
            >
              <HeartHandshake className="w-4 h-4 text-white" /> Donate to Channel
            </Link>
            <a
              href={`tel:${config.contact.phone1.replace(/\s+/g, '')}`}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0B3D2E] to-[#116149] border border-[#FFD700]/40 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <Phone className="w-4 h-4 text-[#FFD700]" /> Call Office: {config.contact.phone1}
            </a>
            <a
              href={`https://wa.me/${config.contact.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
