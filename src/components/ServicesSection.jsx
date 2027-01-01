import React from 'react';
import { useChannel } from '../context/ChannelContext';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon, getWhatsAppUrl } from './WhatsAppIcon';

export const ServicesSection = () => {
  const { config } = useChannel();

  return (
    <section id="services" className="py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100/70 px-3 py-1 rounded-full">
              Devotional Bookings
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 font-heading">
              Online Services & Sponsoring
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-2 max-w-xl">
              Sponsor Holy Mass, Rosary prayers, birthday wishes, wedding anniversaries, or memorial tributes broadcast directly on {config.name}.
            </p>
          </div>
          <a
            href="#donate"
            className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1.5 self-start md:self-auto"
          >
            Need custom broadcast hours? Contact Patrons Desk <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.services.map((svc) => (
            <div
              key={svc.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                  <span className="text-white font-bold text-lg">{svc.title}</span>
                </div>
                <span className="absolute top-3 right-3 bg-amber-500 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow">
                  ₹{svc.suggestedOffering}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-amber-600 font-semibold mb-1">{svc.tamilTitle}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{svc.description}</p>
                </div>
                <a
                  href={getWhatsAppUrl(
                    config,
                    `Hello Deva TV, I would like to book / sponsor: ${svc.title} (Suggested Offering: ₹${svc.suggestedOffering}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 w-full py-2.5 px-4 rounded-xl btn-gold font-medium text-sm flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Book / Sponsor Online
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
