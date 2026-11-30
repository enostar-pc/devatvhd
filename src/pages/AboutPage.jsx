import React from 'react';
import { PageHeader, AboutSection, ContactSection } from '../components';

export const AboutPage = () => {
  return (
    <div>
      <PageHeader
        badge="About Our Ministry"
        title="About Deva TV & St. Devasahayam Heritage"
        tamilTitle="தேவ தொலைக்காட்சி பற்றி"
        subtitle="Discover our vision, the inspiration of Saint Devasahayam Pillai, our broadcast studio at Elanthavilai, and our mission to bring the Light of Christ to every home."
        breadcrumbCurrent="About Us"
        theme="royal"
      />
      <AboutSection />
      <ContactSection />
    </div>
  );
};
