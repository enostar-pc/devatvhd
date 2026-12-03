import React from 'react';
import { PageHeader, AboutSection, ContactSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const AboutPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.about || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "About Our Ministry"}
        title={h.title || "About Deva TV & St. Devasahayam Heritage"}
        tamilTitle={h.tamilTitle || "தேவ தொலைக்காட்சி பற்றி"}
        subtitle={h.subtitle || "Discover our vision, the inspiration of Saint Devasahayam Pillai, our broadcast studio at Elanthavilai, and our mission to bring the Light of Christ to every home."}
        breadcrumbCurrent="About Us"
        theme="royal"
      />
      <AboutSection />
      <ContactSection />
    </div>
  );
};
