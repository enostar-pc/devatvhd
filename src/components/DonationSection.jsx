import React from 'react';
import { useChannel } from '../context/ChannelContext';
import { Landmark, Copy, Smartphone, ExternalLink } from 'lucide-react';

export const DonationSection = () => {
  const { config, showToast } = useChannel();

  const copyToClipboard = (text, label) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      showToast(`Copied ${label}: ${text} to clipboard!`, 'success');
    }
  };

  const rawUpiId = String(config.donation.upiId || '').trim();
  const payeeName = config.donation.trustName || config.name || 'DEVA TV';
  const upiPayUrl = `upi://pay?pa=${encodeURIComponent(rawUpiId)}&pn=${encodeURIComponent(payeeName)}&tn=${encodeURIComponent(`Support ${config.name}`)}&cu=INR`;
  const upiUri = encodeURIComponent(upiPayUrl);
  const qrUrl =
    config.donation.qrImage ||
    `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${upiUri}`;

  const handleUpiLaunch = () => {
    if (navigator.clipboard && rawUpiId) {
      navigator.clipboard.writeText(rawUpiId).catch(() => {});
    }
    showToast(`Opening UPI app for ${rawUpiId} (UPI copied to clipboard)`, 'info');
  };

  return (
    <section id="donate" className="py-20 bg-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-amber-200/80 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info & Bank Details */}
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                Partner in Media Evangelization
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-heading">
                Support <span className="text-amber-600">{config.name}</span>
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {config.name} operates purely through the generous offerings and tithes of viewers like you. Your donations help sustain 24x7 satellite uplinking, high-definition studio productions, church liturgy telecasts, and free spiritual content across India and abroad.
              </p>

              {/* Bank Details Box */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-amber-600" /> Direct Bank Transfer (NEFT / RTGS / IMPS)
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Beneficiary Name</span>
                    <span className="font-bold text-slate-800">{config.donation.trustName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Bank & Branch</span>
                    <span className="font-bold text-slate-800">
                      {config.donation.bankName}, {config.donation.branch}
                    </span>
                  </div>
                  {config.donation.accountNumber && (
                    <div>
                      <span className="text-slate-400 block font-medium">Account Number</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 text-sm">
                          {config.donation.accountNumber}
                        </span>
                        <button
                          onClick={() => copyToClipboard(config.donation.accountNumber, 'Account Number')}
                          className="text-amber-600 hover:text-amber-700 font-semibold text-[11px] flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" /> Copy
                        </button>
                      </div>
                    </div>
                  )}
                  {config.donation.ifscCode && (
                    <div>
                      <span className="text-slate-400 block font-medium">IFSC Code</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 text-sm">
                          {config.donation.ifscCode}
                        </span>
                        <button
                          onClick={() => copyToClipboard(config.donation.ifscCode, 'IFSC Code')}
                          className="text-amber-600 hover:text-amber-700 font-semibold text-[11px] flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" /> Copy
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-500 italic">
                * All donations made to {config.donation.trustName} are eligible for income tax exemption under 80G of the IT Act. Receipts will be sent to your registered WhatsApp/Email.
              </p>
            </div>

            {/* Right UPI QR Card (Forest Green to Emerald with Gold Lights) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="bg-gradient-to-br from-[#0B3D2E] via-[#0E4E3A] to-[#116149] p-6 rounded-3xl text-white shadow-2xl text-center w-full max-w-sm border-2 border-[#FFD700]/40 relative overflow-hidden">
                {/* Gold Lights Glow Overlay */}
                <div className="gold-lights-overlay"></div>

                <div className="relative z-10">
                  <span className="text-[11px] uppercase tracking-widest font-black text-[#FFD700] flex items-center justify-center gap-1.5">
                    Instant UPI Donation
                  </span>
                  <h3 className="font-bold text-xl mt-1 text-white">Scan & Pay via any UPI App</h3>
                  
                  <div className="bg-white p-3.5 rounded-2xl shadow-inner mt-4 inline-block border-2 border-[#FFD700]/40">
                    <img src={qrUrl} alt={`${config.name} UPI QR`} className="w-48 h-48 mx-auto object-contain" />
                  </div>

                  <div className="mt-4 bg-[#0B1A4A]/80 backdrop-blur-sm p-3 rounded-xl flex items-center justify-between text-xs border border-[#1B3A8C]">
                    <div className="text-left">
                      <span className="text-slate-300 block text-[10px]">UPI ID</span>
                      <span className="font-mono font-bold text-[#FFD700]">{config.donation.upiId}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(config.donation.upiId, 'UPI ID')}
                      className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm transition"
                    >
                      Copy
                    </button>
                  </div>

                  {rawUpiId && (
                    <a
                      href={upiPayUrl}
                      onClick={handleUpiLaunch}
                      className="mt-3 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition"
                      title={`Open installed UPI app to pay ${rawUpiId}`}
                    >
                      <Smartphone className="w-4 h-4 shrink-0" />
                      <span>Pay Now via UPI App</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                    </a>
                  )}

                  <div className="flex items-center justify-center gap-4 mt-4 text-xs font-semibold text-emerald-100">
                    <span>GPay</span>
                    <span>•</span>
                    <span>PhonePe</span>
                    <span>•</span>
                    <span>Paytm</span>
                    <span>•</span>
                    <span>BHIM</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
