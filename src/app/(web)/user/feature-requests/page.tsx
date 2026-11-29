import { Bounded } from '@/components/shared/Bounded';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import React from 'react';
import { UserFeatureRequestForm } from './_section/Form';

const UserFeatureRequestsPage = () => {
  return (
    <Bounded as={'main'} spacing="lg">
      <UserDashboardHero
        title="Feature requests"
        eyebrow="Good ideas grow here."
        body1={`Have an idea that could make Harubloom more useful? We'd love to hear it. Your suggestions help shape the tools and experiences we build next.`}
        body2={`Tell us what you'd like to see, how it would help you, and what would make your experience better. Your ideas help guide the future of Harubloom.`}
      />

      <UserFeatureRequestForm />
    </Bounded>
  );
};

export default UserFeatureRequestsPage;
