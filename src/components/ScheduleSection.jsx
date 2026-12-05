import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useChannel } from '../context/ChannelContext';
import { Bell, ArrowRight, UserCircle, CalendarX, Tv } from 'lucide-react';
import { filterScheduleByDay, getIstDayName } from '../utils/schedule';

export const ScheduleSection = () => {
  const { config, showToast } = useChannel();
  const [filter, setFilter] = useState('all');
  const [dayMode, setDayMode] = useState(() => (getIstDayName() === 'sunday' ? 'sunday' : 'weekday'));

  const daySchedule = useMemo(() => {
    const targetDay = dayMode === 'sunday' ? 'sunday' : 'monday';
    return filterScheduleByDay(config.schedule, targetDay);
  }, [config.schedule, dayMode]);

  const filteredSchedule = useMemo(() => {
    return daySchedule.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'saints') return item.category.toLowerCase().includes('saint') || item.category.toLowerCase().includes('teaching');
      return item.category.toLowerCase().includes(filter.toLowerCase());
    });
  }, [daySchedule, filter]);

  return (
    <section id="schedule" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FFD700] bg-gradient-to-r from-[#0B1A4A] to-[#1B3A8C] px-3.5 py-1 rounded-full shadow-sm border border-[#FFD700]/30 inline-flex items-center gap-1.5">
            <Tv className="w-3.5 h-3.5 text-[#FFD700]" /> Electronic Program Guide (EPG)
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 font-heading">
            Daily Broadcast Schedule
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-2">
            Explore Deva TV's 24-hour spiritual programming lineup across Holy Masses, Rosary prayers, Saints history, and Bible movies.
          </p>

          {/* Day Toggle (Mon-Sat vs Sunday Special) */}
          <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm mt-5">
            <button
              onClick={() => setDayMode('weekday')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                dayMode === 'weekday'
                  ? 'bg-[#0B1A4A] text-[#FFD700] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mon – Sat Schedule
            </button>
            <button
              onClick={() => setDayMode('sunday')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                dayMode === 'sunday'
                  ? 'bg-[#0B1A4A] text-[#FFD700] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sunday Schedule
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { label: 'All Programs', val: 'all' },
              { label: 'Holy Mass (திருப்பலி)', val: 'holy mass' },
              { label: 'Rosary & Prayers', val: 'prayer' },
              { label: 'Saints History', val: 'saints' },
              { label: 'Bible Movies', val: 'movies' },
              { label: 'Malayalam Songs', val: 'music' },
              { label: 'Children’s Time', val: 'kids' }
            ].map((tab) => (
              <button
                key={tab.val}
                onClick={() => setFilter(tab.val)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
                  filter === tab.val
                    ? 'bg-gradient-to-r from-[#0B1A4A] via-[#132766] to-[#1B3A8C] text-white border border-[#FFD700]/40 shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSchedule.length === 0 ? (
            <div className="col-span-full text-center py-12 text-slate-400">
              <CalendarX className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p>No programs found for this category.</p>
            </div>
          ) : (
            filteredSchedule.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between group"
              >
                <div>
                  {item.image && (
                    <div className="relative h-44 overflow-hidden bg-slate-900">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
                      
                      {item.isLive && (
                        <span className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span> Live
                        </span>
                      )}

                      <span className="absolute bottom-3 left-3 text-xs font-bold px-2.5 py-1 bg-black/70 backdrop-blur-sm text-white rounded-lg border border-white/20">
                        {item.time}
                      </span>
                      
                      <span className="absolute bottom-3 right-3 text-[11px] font-semibold px-2 py-0.5 bg-amber-500/90 text-white rounded shadow-sm">
                        {item.category}
                      </span>
                    </div>
                  )}

                  <div className="p-5">
                    {!item.image && (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md border border-amber-200/60">
                          {item.time}
                        </span>
                        <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                          {item.category}
                        </span>
                      </div>
                    )}
                    <h4 className="font-bold text-slate-800 text-lg leading-snug group-hover:text-amber-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-amber-600 font-medium mt-0.5">{item.tamilTitle}</p>
                    <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                      <UserCircle className="w-3.5 h-3.5 text-slate-400" /> {item.host} • {item.duration}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => showToast(`Reminder set for "${item.title}" at ${item.time}!`, 'success')}
                    className="text-xs font-semibold text-slate-600 hover:text-amber-600 flex items-center gap-1 transition"
                  >
                    <Bell className="w-3.5 h-3.5" /> Set Reminder
                  </button>
                  <Link to="/live-tv" className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1">
                    Watch Channel <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
