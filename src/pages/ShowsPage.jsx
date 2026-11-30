import React from 'react';
import { PageHeader, ShowsSection } from '../components';

export const ShowsPage = () => {
  return (
    <div>
      <PageHeader
        badge="YouTube Video on Demand"
        title="Featured Shows & Sacred Archives"
        tamilTitle="சிறப்பு ஆன்மீக நிகழ்ச்சிகள்"
        subtitle="Watch full episodes of saint documentaries, children's animated Bible stories, youth programs, and gospel discourses updated regularly from our YouTube channel."
        breadcrumbCurrent="Shows & Archive"
        theme="royal"
      />
      <ShowsSection />
    </div>
  );
};
