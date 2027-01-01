import React from 'react';
import { useChannel } from '../context/ChannelContext';
import { MapPin, Tv, Users, ExternalLink, Navigation } from 'lucide-react';
import { WhatsAppIcon, getWhatsAppUrl } from './WhatsAppIcon';
import { YouTubeIcon, getYouTubeUrl } from './YouTubeIcon';

export const AboutSection = () => {
  const { config } = useChannel();
  const whatsappUrl = getWhatsAppUrl(config);
  const youtubeUrl = getYouTubeUrl(config);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100/70 px-3 py-1 rounded-full">
              About Deva TV
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 font-heading">
              Rooted in Faith, Serving Kanyakumari & Beyond
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-4 leading-relaxed">
              {config.shortDesc} Headquartered near historic <strong>St. George's Kurusady, Elanthavilai</strong> (Thickanamcode / Neyyoor, Kanyakumari District), Deva TV was established to celebrate local Catholic heritage, promote devotion to <strong>Saint Devasahayam Pillai</strong>, and broadcast parish celebrations, animated biblical teachings, and live Holy Masses.
            </p>
            
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 mt-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700">
                <span className="font-bold text-slate-900 block">Deva TV Studio & Media Centre:</span>
                Near St. George's Kurusady, Elanthavilai, Thickanamcode, Neyyoor, Tamil Nadu 629804.
                <a
                  href={config.contact.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-700 hover:text-amber-800 hover:underline font-bold inline-flex items-center gap-1 mt-1.5"
                >
                  <Navigation className="w-3.5 h-3.5" /> Open in Google Maps & Get Directions &rarr;
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <Tv className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                <span className="font-black text-xl text-slate-900">24/7</span>
                <p className="text-[11px] text-slate-500 font-semibold">HD Broadcast</p>
              </div>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-slate-50 hover:bg-red-50 border border-slate-200 hover:border-red-200 text-center transition block"
                title="Open Deva TV YouTube Channel"
              >
                <YouTubeIcon className="w-6 h-5 text-[#FF0000] mx-auto mb-1" />
                <span className="font-black text-xl text-slate-900">{config.youtubeStream?.channelHandle || '@devatvin'}</span>
                <p className="text-[11px] text-slate-500 font-semibold">Official Channel</p>
              </a>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <Users className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <span className="font-black text-xl text-slate-900">1000+</span>
                <p className="text-[11px] text-slate-500 font-semibold">Feasts Covered</p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 p-4 rounded-2xl bg-emerald-50/90 hover:bg-emerald-100/90 border border-emerald-200 shadow-sm flex items-center justify-between gap-4 transition group"
              title="Open Deva TV on WhatsApp"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
                  <WhatsAppIcon className="w-6 h-6" />
                </span>
                <div>
                  <span className="font-bold text-slate-900 text-sm block">
                    Connect with Deva TV on WhatsApp
                  </span>
                  <span className="text-xs text-emerald-800 font-medium">
                    Tap logo to message {config.contact.whatsapp} directly
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-white px-3 py-1.5 rounded-xl border border-emerald-200 shadow-xs shrink-0 inline-flex items-center gap-1 group-hover:bg-[#25D366] group-hover:text-white group-hover:border-[#25D366] transition">
                Chat <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 p-4 rounded-2xl bg-red-50/90 hover:bg-red-100/90 border border-red-200 shadow-sm flex items-center justify-between gap-4 transition group"
              title="Open Deva TV on YouTube"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
                  <YouTubeIcon className="w-6 h-6" />
                </span>
                <div>
                  <span className="font-bold text-slate-900 text-sm block">
                    Watch Deva TV on YouTube
                  </span>
                  <span className="text-xs text-red-800 font-medium">
                    Tap logo to visit {config.youtubeStream?.channelHandle || '@devatvin'} on YouTube
                  </span>
                </div>
              </div>
              <span className="text-xs font-bold text-red-700 bg-white px-3 py-1.5 rounded-xl border border-red-200 shadow-xs shrink-0 inline-flex items-center gap-1 group-hover:bg-[#FF0000] group-hover:text-white group-hover:border-[#FF0000] transition">
                Watch <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          {/* Interactive Deva TV Studio Location Map */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 bg-slate-100 group">
            {/* Header pill overlay on the map */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
              <div className="bg-[#0B1A4A]/95 backdrop-blur-md text-white py-1.5 px-3.5 rounded-xl border border-white/20 shadow-lg pointer-events-auto">
                <span className="text-[10px] font-black uppercase text-[#FFD700] tracking-wider block">
                  Studio Location
                </span>
                <span className="text-xs font-bold text-white flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-400" /> Deva Tv, Elanthavilai
                </span>
              </div>
              <a
                href={config.contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white/95 hover:bg-white text-slate-900 hover:text-amber-600 py-1.5 px-3 rounded-xl border border-slate-200 shadow-lg text-xs font-bold flex items-center gap-1.5 transition pointer-events-auto"
                title="Open location on Google Maps"
              >
                <span>Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Embedded Live Google Maps Iframe for Deva TV */}
            <div className="w-full h-[400px] sm:h-[430px] relative">
              <iframe
                title="Deva Tv Studio Location Map"
                src={config.contact.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Bottom quick navigation bar */}
            <div className="bg-gradient-to-r from-[#0B1A4A] to-[#1B3A8C] p-3 text-white flex items-center justify-between text-xs px-4">
              <span className="text-slate-200 truncate pr-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                <span className="truncate">Near St. George's Kurusady, Thickanamcode, Neyyoor</span>
              </span>
              <a
                href={config.contact.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#FFD700] hover:underline shrink-0 flex items-center gap-1"
              >
                Directions <Navigation className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
