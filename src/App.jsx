import React, { lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ChannelProvider } from './context/ChannelContext';
import { MainLayout } from './layouts/MainLayout';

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

export const App = () => {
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
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </Router>
    </ChannelProvider>
  );
};

export default App;
