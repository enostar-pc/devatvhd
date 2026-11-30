import React from 'react';
import { PageHeader, HeroSection, QuickPillars, DthSection } from '../components';

export const LiveTvPage = () => {
  return (
    <div>
      <PageHeader
        badge="Live Broadcast 24x7"
        title="24x7 Live TV Broadcast"
        tamilTitle="நேரலை தொலைக்காட்சி ஒளிபரப்பு"
        subtitle="Watch Deva TV live Tamil Holy Masses, Saint Devasahayam devotions, novenas, and sacred hymns streaming in full HD worldwide."
        breadcrumbCurrent="Live TV"
        theme="royal"
      />
      <HeroSection />
      <QuickPillars />
      <DthSection />
    </div>
  );
};
