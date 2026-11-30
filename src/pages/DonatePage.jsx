import React from 'react';
import { PageHeader, DonationSection } from '../components';

export const DonatePage = () => {
  return (
    <div>
      <PageHeader
        badge="Evangelization Mission Support"
        title="Support Deva TV"
        tamilTitle="தேவ தொலைக்காட்சி நற்செய்தி பணிக்கு உதவுங்கள்"
        subtitle="Your generous contribution supports daily Holy Mass broadcasts, rural parish live telecasts, and 24x7 gospel telecasting to thousands of Catholic homes worldwide."
        breadcrumbCurrent="Donate"
        theme="royal"
      />
      <DonationSection />
    </div>
  );
};
