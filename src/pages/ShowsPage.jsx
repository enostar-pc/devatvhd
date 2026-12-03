import React from 'react';
import { PageHeader, ShowsSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const ShowsPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.shows || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "YouTube Video on Demand"}
        title={h.title || "Featured Shows & Sacred Archives"}
        tamilTitle={h.tamilTitle || "சிறப்பு ஆன்மீக நிகழ்ச்சிகள்"}
        subtitle={h.subtitle || "Watch full episodes of saint documentaries, children's animated Bible stories, youth programs, and gospel discourses updated regularly from our YouTube channel."}
        breadcrumbCurrent="Shows & Archive"
        theme="royal"
      />
      <ShowsSection />
    </div>
  );
};
