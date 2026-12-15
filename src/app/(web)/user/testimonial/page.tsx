'use client';

import type React from 'react';
import { TestimonialForm } from '@/components/forms/user/TestimonialForm';
import { Bounded } from '@/components/shared/Bounded';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { useCreateTestimonial } from '@/hooks/user/testimonial.hook';

const TestimonialPage = (): React.JSX.Element => {
  const createAction = useCreateTestimonial();

  return (
    <Bounded as={'main'} spacing="lg">
      <UserDashboardHero
        title="Testimonials"
        eyebrow="Your experience helps us grow."
        body1={`Harubloom is growing with the people who use it. Your thoughts, experiences, and feedback help us understand what we're doing well and where we can do better.`}
        body2={`Share your experience with Harubloom and let others know how it fits into your everyday life. Every honest review helps us make the experience better for everyone.`}
      />

      <TestimonialForm
        action={async (data) => await createAction.mutateAsync(data)}
      />
    </Bounded>
  );
};

export default TestimonialPage;
