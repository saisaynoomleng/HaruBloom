import { env } from '@/lib/env/client';
import type React from 'react';
import { Link, Container, Section, Hr } from 'react-email';

export const UnsubscribeEmailLink = ({
  email,
}: {
  email: string;
}): React.JSX.Element => {
  return (
    <Container className="mx-auto mt-8 text-center">
      <Hr />

      <Section>
        <Link
          href={`${env.NEXT_PUBLIC_APP_URL}/unsubscribe?email=${encodeURIComponent(email)}`}
          target="_blank"
          rel="nofollow noreferrer"
          className="text-accent"
        >
          Unsubscribe
        </Link>
      </Section>
    </Container>
  );
};
