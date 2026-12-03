import React from 'react';
import { PageHeader, ScheduleSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const SchedulePage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.schedule || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "Electronic Program Guide"}
        title={h.title || "Daily Broadcast Schedule"}
        tamilTitle={h.tamilTitle || "தினசரி நிகழ்ச்சி நிரல்"}
        subtitle={h.subtitle || "Complete 24-hour spiritual programming schedule across liturgical Holy Masses, rosary prayers, Bible stories, and hymns."}
        breadcrumbCurrent="Program Schedule"
        theme="royal"
      />
      <ScheduleSection />
    </div>
  );
};
