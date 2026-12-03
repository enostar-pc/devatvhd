import React, { lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ChannelProvider } from './context/ChannelContext';
import { MainLayout } from './layouts/MainLayout';
import { isSecurityLocked } from './utils/security';
import { Lock } from 'lucide-react';

// Code-split route components for optimized bundle performance
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const LiveTvPage = lazy(() => import('./pages/LiveTvPage').then((m) => ({ default: m.LiveTvPage })));
const SchedulePage = lazy(() => import('./pages/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const PrayerRequestPage = lazy(() => import('./pages/PrayerRequestPage').then((m) => ({ default: m.PrayerRequestPage })));
const ShowsPage = lazy(() => import('./pages/ShowsPage').then((m) => ({ default: m.ShowsPage })));
const DthPage = lazy(() => import('./pages/DthPage').then((m) => ({ default: m.DthPage })));
const DonatePage = lazy(() => import('./pages/DonatePage').then((m) => ({ default: m.DonatePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

export const App = () => {
  const [securityLocked, setSecurityLocked] = useState(() => isSecurityLocked());

  useEffect(() => {
    const onLockChange = (e) => {
      setSecurityLocked(Boolean(e?.detail?.locked));
    };
    window.addEventListener('devatv:security-lock', onLockChange);
    return () => window.removeEventListener('devatv:security-lock', onLockChange);
  }, []);

  if (securityLocked) {
    return (
      <div className="min-h-screen bg-[#07112d] text-white flex items-center justify-center p-6 text-center select-none">
        <div className="max-w-md bg-[#0B1A4A] border border-amber-400/40 rounded-2xl p-8 shadow-2xl">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-500/20 border border-red-400/40 flex items-center justify-center">
            <Lock className="w-6 h-6 text-red-400" />
          </div>
          <h1 className="text-xl font-bold font-heading text-amber-300">
            Protected Broadcast Mode
          </h1>
          <p className="text-sm text-slate-300 mt-3 leading-relaxed">
            Browser Developer Tools / Inspection is disabled on Deva TV to protect live stream feeds and content. Please close Developer Tools to resume viewing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ChannelProvider>
      <Router>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="live-tv" element={<LiveTvPage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="prayer-request" element={<PrayerRequestPage />} />
            <Route path="shows" element={<ShowsPage />} />
            <Route path="dth" element={<DthPage />} />
            <Route path="donate" element={<DonatePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </Router>
    </ChannelProvider>
  );
};

export default App;
