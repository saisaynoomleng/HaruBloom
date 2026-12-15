import type React from 'react';
import { Container, Hr, Link, Section } from 'react-email';
import { env } from '@/lib/env/client';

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
