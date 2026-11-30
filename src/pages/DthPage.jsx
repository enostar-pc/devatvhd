import React from 'react';
import { PageHeader, DthSection } from '../components';

export const DthPage = () => {
  return (
    <div>
      <PageHeader
        badge="Television Tuning Guide"
        title="Cable TV & DTH Network Guide"
        tamilTitle="டிவி சேனல் எண்கள் மற்றும் இணைப்பு முறை"
        subtitle="Step-by-step channel tuning guide for Deva TV across all leading Tamil Nadu cable operators, digital set-top boxes, and Smart TV applications."
        breadcrumbCurrent="Cable & DTH"
        theme="royal"
      />
      <DthSection />
    </div>
  );
};
