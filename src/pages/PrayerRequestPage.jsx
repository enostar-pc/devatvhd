import React from 'react';
import { PageHeader, PrayerRequestSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const PrayerRequestPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.prayerRequest || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "24x7 Intercessory Prayer Desk"}
        title={h.title || "Send Your Prayer Request"}
        tamilTitle={h.tamilTitle || "உங்கள் ஜெப தேவைகளை பகிருங்கள்"}
        subtitle={h.subtitle || "Our intercessory prayer warriors at Elanthavilai St. George Kurusady will place your intentions before the Blessed Sacrament and in the daily telecast Holy Mass."}
        breadcrumbCurrent="Prayer Request"
        theme="forest"
      />
      <PrayerRequestSection />
    </div>
  );
};
