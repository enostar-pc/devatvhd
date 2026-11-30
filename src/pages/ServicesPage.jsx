import React from 'react';
import { PageHeader, ServicesSection, DonationSection } from '../components';

export const ServicesPage = () => {
  return (
    <div>
      <PageHeader
        badge="Devotional Bookings"
        title="Sacred Services & Mass Sponsoring"
        tamilTitle="திருப்பலி மற்றும் நேர்ச்சை சேவைகள்"
        subtitle="Sponsor Daily Holy Masses, Church Feast live broadcasts, Birthday Blessings, Wedding Anniversaries, and Ninaivu Anjali tributes on Deva TV."
        breadcrumbCurrent="Services & Mass"
        theme="royal"
      />
      <ServicesSection />
      <DonationSection />
    </div>
  );
};
