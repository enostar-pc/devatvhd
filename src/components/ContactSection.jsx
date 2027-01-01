import React, { useState } from 'react';
import { useChannel } from '../context/ChannelContext';
import { MapPin, Phone, Mail, Send, Navigation, ExternalLink, Instagram, Facebook } from 'lucide-react';
import { WhatsAppIcon, getWhatsAppUrl } from './WhatsAppIcon';
import { YouTubeIcon, getYouTubeUrl } from './YouTubeIcon';

export const ContactSection = () => {
  const { config, showToast } = useChannel();
  const whatsappUrl = getWhatsAppUrl(config);
  const youtubeUrl = getYouTubeUrl(config);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(`Thank you, ${formData.name}. Your message has been sent to the Deva TV desk.`, 'success');
    setFormData({ name: '', contact: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100/70 px-3 py-1 rounded-full">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 font-heading">
            Contact {config.name} Media Centre
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            We welcome your feedback, testimonies, program proposals, and prayer requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Contact Details & Studio Location Map */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl shrink-0">
                <MapPin className="w-6 h-6" />
              </span>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Studio & Office Address</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {config.contact.address}
                </p>
                <a
                  href={config.contact.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-700 hover:text-amber-800 hover:underline font-bold text-xs inline-flex items-center gap-1 mt-2"
                >
                  <Navigation className="w-3.5 h-3.5" /> View on Google Maps &rarr;
                </a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl shrink-0">
                <Phone className="w-6 h-6" />
              </span>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Telephone Hotline</h4>
                <p className="text-xs text-slate-600 mt-1">
                  General Office: <span className="font-semibold">{config.contact.phone1}</span>
                </p>
                <p className="text-xs text-slate-600">
                  Prayer Line: <span className="font-semibold text-amber-600">{config.contact.prayerHotline}</span>
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center text-xl shrink-0">
                <Mail className="w-6 h-6" />
              </span>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Official Email</h4>
                <p className="text-xs text-slate-600 mt-1">
                  General Inquiries: <span className="font-semibold">{config.contact.email}</span>
                </p>
                <p className="text-xs text-slate-600">
                  Prayer Petitions: <span className="font-semibold">{config.contact.prayerEmail}</span>
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-white p-6 rounded-2xl border border-emerald-200 hover:border-[#25D366] shadow-sm flex items-start gap-4 transition group"
              title="Open Deva TV WhatsApp"
            >
              <span className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <WhatsAppIcon className="w-7 h-7" />
              </span>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-sm">Official WhatsApp</h4>
                <p className="text-xs text-slate-600 mt-1">
                  WhatsApp Desk: <span className="font-semibold text-emerald-700">{config.contact.whatsapp}</span>
                </p>
                <span className="text-emerald-700 group-hover:text-emerald-800 group-hover:underline font-bold text-xs inline-flex items-center gap-1 mt-2">
                  Chat on WhatsApp <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            <a
              href={youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-white p-6 rounded-2xl border border-red-200 hover:border-[#FF0000] shadow-sm flex items-start gap-4 transition group"
              title="Open Deva TV YouTube Channel"
            >
              <span className="w-12 h-12 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <YouTubeIcon className="w-7 h-7" />
              </span>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-sm">Official YouTube</h4>
                <p className="text-xs text-slate-600 mt-1">
                  YouTube Channel: <span className="font-semibold text-red-700">{config.youtubeStream?.channelHandle || '@devatvin'}</span>
                </p>
                <span className="text-red-700 group-hover:text-red-800 group-hover:underline font-bold text-xs inline-flex items-center gap-1 mt-2">
                  Open on YouTube <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            {/* Studio Map Box */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5 text-slate-900">
                  <MapPin className="w-4 h-4 text-red-500" /> Deva Tv Studio Map
                </span>
                <a
                  href={config.contact.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-amber-700 hover:underline flex items-center gap-1"
                >
                  Directions <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full h-48 relative">
                <iframe
                  title="Deva Tv Location Map"
                  src={config.contact.mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h4 className="font-bold text-slate-900 text-base mb-4 font-heading">
                Send Us a Direct Message
              </h4>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Peter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Email / Phone *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="john@example.com"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Program feedback / Question"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Message *
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </div>

            {/* Official Instagram QR & Social Follow Card */}
            <div className="mt-6 bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-5">
              <a
                href={config.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-32 sm:w-36 shrink-0 bg-white p-2 rounded-2xl border border-pink-100 shadow-md hover:scale-105 transition-transform"
                title="Scan or click to open Deva TV Instagram (@deva_tv_hd)"
              >
                <img
                  src={config.social.instagramQr}
                  alt="Deva TV HD Instagram QR Code"
                  className="w-full h-auto rounded-xl block"
                  loading="lazy"
                />
              </a>
              <div className="text-center sm:text-left flex-1 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full">
                  <Instagram className="w-3.5 h-3.5" /> Official Social Media
                </span>
                <h4 className="font-bold text-slate-900 text-base sm:text-lg mt-2 font-heading">
                  Scan & Follow Deva TV HD
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Scan this QR code with your phone camera to watch reels, daily devotional clips, and feast updates on Instagram, Facebook, YouTube & WhatsApp.
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mt-3">
                  <a
                    href={config.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:opacity-95 text-white text-xs font-bold shadow-sm transition"
                  >
                    <Instagram className="w-3.5 h-3.5" /> {config.social.instagramHandle || '@deva_tv_hd'}
                  </a>
                  <a
                    href={config.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition"
                  >
                    <Facebook className="w-3.5 h-3.5" /> Facebook Page
                  </a>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF0000] hover:bg-red-700 text-white text-xs font-bold shadow-sm transition"
                    title="Open Deva TV YouTube Channel"
                  >
                    <YouTubeIcon className="w-4 h-4" /> YouTube
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold shadow-sm transition"
                    title="Open Deva TV WhatsApp"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
