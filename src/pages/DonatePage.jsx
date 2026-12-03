import React from 'react';
import { PageHeader, DonationSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const DonatePage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.donate || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "Evangelization Mission Support"}
        title={h.title || "Support Deva TV"}
        tamilTitle={h.tamilTitle || "தேவ தொலைக்காட்சி நற்செய்தி பணிக்கு உதவுங்கள்"}
        subtitle={h.subtitle || "Your generous contribution supports daily Holy Mass broadcasts, rural parish live telecasts, and 24x7 gospel telecasting to thousands of Catholic homes worldwide."}
        breadcrumbCurrent="Donate"
        theme="royal"
      />
      <DonationSection />
    </div>
  );
};
