import React from 'react';
import { PageHeader, HeroSection, QuickPillars, DthSection } from '../components';
import { useChannel } from '../context/ChannelContext';

export const LiveTvPage = () => {
  const { config } = useChannel();
  const h = config.pageHeaders?.liveTv || {};

  return (
    <div>
      <PageHeader
        badge={h.badge || "Live Broadcast 24x7"}
        title={h.title || "24x7 Live TV Broadcast"}
        tamilTitle={h.tamilTitle || "நேரலை தொலைக்காட்சி ஒளிபரப்பு"}
        subtitle={h.subtitle || "Watch Deva TV live Tamil Holy Masses, Saint Devasahayam devotions, novenas, and sacred hymns streaming in full HD worldwide."}
        breadcrumbCurrent="Live TV"
        theme="royal"
      />
      <HeroSection />
      <QuickPillars />
      <DthSection />
    </div>
  );
};
