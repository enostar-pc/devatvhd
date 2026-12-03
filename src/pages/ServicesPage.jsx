import React from 'react';
import { PageHeader, ServicesSection, DonationSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const ServicesPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.services || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "Devotional Bookings"}
        title={h.title || "Sacred Services & Mass Sponsoring"}
        tamilTitle={h.tamilTitle || "திருப்பலி மற்றும் நேர்ச்சை சேவைகள்"}
        subtitle={h.subtitle || "Sponsor Daily Holy Masses, Church Feast live broadcasts, Birthday Blessings, Wedding Anniversaries, and Ninaivu Anjali tributes on Deva TV."}
        breadcrumbCurrent="Services & Mass"
        theme="royal"
      />
      <ServicesSection />
      <DonationSection />
    </div>
  );
};
