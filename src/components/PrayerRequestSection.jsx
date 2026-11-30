import React, { useState } from 'react';
import { useChannel } from '../context/ChannelContext';
import { Check, MessageCircle, Send } from 'lucide-react';

export const PrayerRequestSection = () => {
  const { config, showToast } = useChannel();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Healing & Health',
    intention: '',
    confidential: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(`Thank you, ${formData.name}. Your prayer petition is placed before the Blessed Sacrament.`, 'success');
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: 'Healing & Health',
      intention: '',
      confidential: true
    });
  };

  return (
    <section id="prayer-request" className="py-20 bg-gradient-to-br from-[#0B3D2E] via-[#0e4f3c] to-[#116149] text-white relative overflow-hidden">
      {/* Radiant Gold Lights Glow Overlay */}
      <div className="gold-lights-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700] bg-[#FFD700]/20 px-3.5 py-1 rounded-full border border-[#FFD700]/40 shadow-sm flex items-center gap-1.5 w-fit">
              <span>✨</span> Pastoral Intercession Ministry
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-heading text-white">
              Send Your Prayer Intentions
            </h2>
            <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
              "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you." (Matthew 7:7)
            </p>
            <p className="text-slate-200 text-xs md:text-sm leading-relaxed">
              Every prayer petition submitted here is placed before the Blessed Sacrament during daily adoration and remembered during Holy Mass on {config.name}.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Remembered in 24-Hour Perpetual Adoration',
                `Intentions recited during Daily Live Holy Mass on ${config.name}`,
                'Confidential pastoral care & telephone prayer counseling'
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-100 text-sm">
                  <span className="w-8 h-8 rounded-full bg-[#FFD700]/20 text-[#FFD700] border border-[#FFD700]/40 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    <Check className="w-4 h-4" />
                  </span>
                  {text}
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-black/25 border border-white/15 flex items-center gap-4 backdrop-blur-xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/25 text-[#FFD700] flex items-center justify-center text-2xl border border-[#FFD700]/30">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-emerald-200">Direct WhatsApp Prayer Cell</span>
                <p className="font-bold text-white text-base">{config.contact.prayerHotline}</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-800 shadow-2xl border-2 border-[#FFD700]/30 relative">
              <h3 className="text-xl font-bold text-slate-900 mb-1 font-heading">
                Submit Prayer Request Online
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Our intercessory prayer team at Elanthavilai will pray for you by name.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Antony Joseph"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g., +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g., name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Intention Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 text-sm bg-white"
                    >
                      <option value="Healing & Health">Healing & Good Health (உடல்நலம்)</option>
                      <option value="Family Peace">Peace & Unity in Family (குடும்ப அமைதி)</option>
                      <option value="Job & Career">Job, Career & Business (தொழில்/வேலை)</option>
                      <option value="Child Blessing">Gift of Children (மழலை வரம்)</option>
                      <option value="Examination">Students & Exams (தேர்வு வெற்றி)</option>
                      <option value="Thanksgiving">Thanksgiving for Blessings (நன்றி வழிபாடு)</option>
                      <option value="Departed Soul">Soul of the Departed (மரித்தோர் மோட்சம்)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Describe Your Prayer Intention *
                  </label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Write your heartfelt prayer petition here..."
                    value={formData.intention}
                    onChange={(e) => setFormData({ ...formData, intention: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-sm"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="confidential-check"
                    checked={formData.confidential}
                    onChange={(e) => setFormData({ ...formData, confidential: e.target.checked })}
                    className="w-4 h-4 text-emerald-600 rounded"
                  />
                  <label htmlFor="confidential-check" className="text-xs text-slate-600">
                    Keep my request strictly confidential with the intercessors
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B3D2E] via-[#0e513e] to-[#116149] hover:from-[#0d4735] hover:to-[#15775a] text-white font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl border border-[#FFD700]/30 transition"
                >
                  <Send className="w-4 h-4 text-[#FFD700]" /> Submit Prayer Request
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
