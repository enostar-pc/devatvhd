import React from 'react';
import { PageHeader, ContactSection } from '../components';

export const ContactPage = () => {
  return (
    <div>
      <PageHeader
        badge="Get in Touch"
        title="Contact & Studio Information"
        tamilTitle="தொடர்பு கொள்ள & அலுவலக முகவரி"
        subtitle="Reach out to our broadcast coordination team, prayer hotline, or visit our central studio located near St. George's Kurusady in Elanthavilai, Kanyakumari."
        breadcrumbCurrent="Contact"
        theme="royal"
      />
      <ContactSection />
    </div>
  );
};
