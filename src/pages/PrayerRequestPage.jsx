import React from 'react';
import { PageHeader, PrayerRequestSection } from '../components';

export const PrayerRequestPage = () => {
  return (
    <div>
      <PageHeader
        badge="24x7 Intercessory Prayer Desk"
        title="Send Your Prayer Request"
        tamilTitle="உங்கள் ஜெப தேவைகளை பகிருங்கள்"
        subtitle="Our intercessory prayer warriors at Elanthavilai St. George Kurusady will place your intentions before the Blessed Sacrament and in the daily telecast Holy Mass."
        breadcrumbCurrent="Prayer Request"
        theme="forest"
      />
      <PrayerRequestSection />
    </div>
  );
};
