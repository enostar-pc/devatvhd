import React, { useState, useMemo } from 'react';
import { useChannel } from '../context/ChannelContext';
import defaultYoutubeData from '../config/youtubeVideos.json';
import { Play, Youtube, X, Calendar, ExternalLink, Sparkles } from 'lucide-react';

export const ShowsSection = () => {
  const { config, showToast, youtubeVideos } = useChannel();
  const [activeVideo, setActiveVideo] = useState(null);
  const [filter, setFilter] = useState('all');

  // Memoize filtered videos to prevent recomputation on modal toggle
  const filteredVideos = useMemo(() => {
    return (youtubeVideos || []).filter((v) => {
      if (filter === 'all') return true;
      if (filter === 'live') return v.title.toLowerCase().includes('live') || v.title.includes('நேரலை') || v.title.includes('🔴');
      if (filter === 'mass') return v.title.toLowerCase().includes('mass') || v.title.includes('திருப்பலி');
      if (filter === 'feast') return v.title.toLowerCase().includes('church') || v.title.includes('ஆலய') || v.title.includes('விழா');
      if (filter === 'message') return v.title.toLowerCase().includes('மறையுரை') || v.title.toLowerCase().includes('message');
      return true;
    });
  }, [youtubeVideos, filter]);

  return (
    <section id="shows" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700] bg-gradient-to-r from-[#0B1A4A] to-[#1B3A8C] px-3.5 py-1 rounded-full shadow-sm border border-[#FFD700]/30 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" /> YouTube Channel Broadcasts
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 font-heading">
              Featured Programs & Live Feeds
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-1.5 max-w-2xl">
              Latest Holy Masses, parish festival processions, school day celebrations, and pastoral messages telecast on <strong>DEVA TV YouTube (@devatvin)</strong>. Automatically updated in real time.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@devatvin?sub_confirmation=1"
              target="_blank"
              rel="noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 transition shadow-md"
            >
              <Youtube className="w-4 h-4" /> Subscribe @devatvin
            </a>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { label: 'All YouTube Videos', val: 'all' },
            { label: '🔴 Live Broadcasts', val: 'live' },
            { label: 'Holy Mass (திருப்பலி)', val: 'mass' },
            { label: 'Parish Feasts & Events', val: 'feast' },
            { label: 'Pastoral Messages (மறையுரை)', val: 'message' }
          ].map((tab) => (
            <button
              key={tab.val}
              onClick={() => setFilter(tab.val)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
                filter === tab.val
                  ? 'bg-gradient-to-r from-[#0B1A4A] to-[#1B3A8C] text-white border border-[#FFD700]/30 shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-md card-hover flex flex-col justify-between group"
            >
              <div
                onClick={() => setActiveVideo(video)}
                className="relative h-48 sm:h-52 overflow-hidden bg-slate-900 cursor-pointer"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  loading="lazy"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition flex items-center justify-center">
                  <span className="w-13 h-13 rounded-full bg-red-600/95 text-white flex items-center justify-center text-lg shadow-xl group-hover:scale-110 transition border-2 border-white">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </span>
                </div>

                {/* Badge if it's Live or Mass */}
                {video.title.toLowerCase().includes('live') && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider flex items-center gap-1 shadow">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span> Live Relay
                  </span>
                )}
                
                <span className="absolute bottom-3 right-3 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded font-mono font-semibold backdrop-blur-xs flex items-center gap-1">
                  <Youtube className="w-3 h-3 text-red-500" /> HD
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4
                    onClick={() => setActiveVideo(video)}
                    className="font-bold text-slate-900 text-base leading-snug line-clamp-2 hover:text-[#1B3A8C] cursor-pointer transition"
                    title={video.title}
                  >
                    {video.title}
                  </h4>
                  {video.description && (
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {video.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setActiveVideo(video)}
                    className="text-xs font-bold text-[#1B3A8C] hover:text-[#0B1A4A] flex items-center gap-1.5 transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Watch Video
                  </button>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-slate-500 hover:text-red-600 flex items-center gap-1 transition"
                  >
                    YouTube <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-950 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/20 relative animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-4 bg-slate-900 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2 pr-4">
                <Youtube className="w-5 h-5 text-red-600 shrink-0" />
                <h4 className="font-bold text-white text-sm sm:text-base line-clamp-1">
                  {activeVideo.title}
                </h4>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative pb-[56.25%] h-0 bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-900 flex items-center justify-between text-xs text-slate-300">
              <span>Channel: <strong className="text-white">DEVA TV (@devatvin)</strong></span>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noreferrer"
                className="btn-gold font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5"
              >
                <Youtube className="w-3.5 h-3.5" /> Watch on YouTube App
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
