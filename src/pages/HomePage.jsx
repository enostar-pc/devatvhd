import React, { lazy, Suspense } from 'react';
import { HeroSection } from '../components/HeroSection';
import { QuickPillars } from '../components/QuickPillars';

// Defer below-the-fold sections so above-the-fold hero & player render immediately
const ScheduleSection = lazy(() => import('../components/ScheduleSection').then((m) => ({ default: m.ScheduleSection })));
const ServicesSection = lazy(() => import('../components/ServicesSection').then((m) => ({ default: m.ServicesSection })));
const ShowsSection = lazy(() => import('../components/ShowsSection').then((m) => ({ default: m.ShowsSection })));
const DthSection = lazy(() => import('../components/DthSection').then((m) => ({ default: m.DthSection })));
const DonationSection = lazy(() => import('../components/DonationSection').then((m) => ({ default: m.DonationSection })));
const AboutSection = lazy(() => import('../components/AboutSection').then((m) => ({ default: m.AboutSection })));
const ContactSection = lazy(() => import('../components/ContactSection').then((m) => ({ default: m.ContactSection })));

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <QuickPillars />
      <Suspense fallback={null}>
        <ScheduleSection />
        <ServicesSection />
        <ShowsSection />
        <DthSection />
        <DonationSection />
        <AboutSection />
        <ContactSection />
      </Suspense>
    </>
  );
};
