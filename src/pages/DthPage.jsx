import React from 'react';
import { PageHeader, DthSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const DthPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.dth || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "Television Tuning Guide"}
        title={h.title || "Cable TV & DTH Network Guide"}
        tamilTitle={h.tamilTitle || "டிவி சேனல் எண்கள் மற்றும் இணைப்பு முறை"}
        subtitle={h.subtitle || "Step-by-step channel tuning guide for Deva TV across all leading Tamil Nadu cable operators, digital set-top boxes, and Smart TV applications."}
        breadcrumbCurrent="Cable & DTH"
        theme="royal"
      />
      <DthSection />
    </div>
  );
};
