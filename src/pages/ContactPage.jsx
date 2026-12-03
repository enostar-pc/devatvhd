import React from 'react';
import { PageHeader, ContactSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const ContactPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.contact || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "Get in Touch"}
        title={h.title || "Contact & Studio Information"}
        tamilTitle={h.tamilTitle || "தொடர்பு கொள்ள & அலுவலக முகவரி"}
        subtitle={h.subtitle || "Reach out to our broadcast coordination team, prayer hotline, or visit our central studio located near St. George's Kurusady in Elanthavilai, Kanyakumari."}
        breadcrumbCurrent="Contact"
        theme="royal"
      />
      <ContactSection />
    </div>
  );
};
