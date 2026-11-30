import React, { useState } from 'react';
import { useChannel } from '../context/ChannelContext';
import { X, CheckCircle2 } from 'lucide-react';

export const BookingModal = () => {
  const { bookingService, closeBooking, showToast } = useChannel();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    intention: '',
    offering: ''
  });

  if (!bookingService) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = formData.offering || bookingService.suggestedOffering;
    showToast(
      `Thank you, ${formData.name}! Your booking for ${bookingService.title} on ${formData.date} (₹${amount}) is received. Our team will contact you.`,
      'success'
    );
    closeBooking();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={closeBooking}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded">
            Devotional Booking
          </span>
          <h3 className="text-xl font-bold text-slate-900 mt-1 font-heading">
            {bookingService.title}
          </h3>
          <p className="text-xs text-amber-600 font-semibold mt-0.5">
            {bookingService.tamilTitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Maria Theresa"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Contact Phone *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Broadcast Date *
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Prayer Intention / Blessing Names *
            </label>
            <textarea
              rows="3"
              required
              placeholder="Names to be displayed on TV & special prayer message..."
              value={formData.intention}
              onChange={(e) => setFormData({ ...formData, intention: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Suggested Offering Amount (₹)
            </label>
            <input
              type="number"
              placeholder={bookingService.suggestedOffering.toString()}
              value={formData.offering}
              onChange={(e) => setFormData({ ...formData, offering: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-amber-500 focus:outline-none font-bold text-amber-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl btn-gold font-bold text-sm tracking-wide shadow flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" /> Confirm Booking & Offering
          </button>
        </form>
      </div>
    </div>
  );
};
