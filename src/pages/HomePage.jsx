import React from 'react';
import {
  HeroSection,
  QuickPillars,
  ScheduleSection,
  ServicesSection,
  PrayerRequestSection,
  ShowsSection,
  DthSection,
  DonationSection,
  AboutSection,
  ContactSection
} from '../components';

export const HomePage = () => {
  return (
    <>
      <HeroSection />
      <QuickPillars />
      <ScheduleSection />
      <ServicesSection />
      <PrayerRequestSection />
      <ShowsSection />
      <DthSection />
      <DonationSection />
      <AboutSection />
      <ContactSection />
    </>
  );
};
