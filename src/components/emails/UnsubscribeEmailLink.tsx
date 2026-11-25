import type React from 'react';
import { Link, Container, Section, Hr } from 'react-email';

export const UnsubscribeEmailLink = ({
  email,
}: {
  email: string;
}): React.JSX.Element => {
  return (
    <Container className="mx-auto text-center">
      <Hr />

      <Section>
        <Link
          href={`https://harubloom.space/unsubscribe?email=${encodeURIComponent(email)}`}
          target="_blank"
          rel="nofollow noreferrer"
        >
          Unsubscribe
        </Link>
      </Section>
    </Container>
  );
};
