import React from 'react';
import { PageHeader, ScheduleSection } from '../components';

export const SchedulePage = () => {
  return (
    <div>
      <PageHeader
        badge="Electronic Program Guide"
        title="Daily Broadcast Schedule"
        tamilTitle="தினசரி நிகழ்ச்சி நிரல்"
        subtitle="Complete 24-hour spiritual programming schedule across liturgical Holy Masses, rosary prayers, Bible stories, and hymns."
        breadcrumbCurrent="Program Schedule"
        theme="royal"
      />
      <ScheduleSection />
    </div>
  );
};
