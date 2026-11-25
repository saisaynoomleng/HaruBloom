import { Container } from 'react-email';
import { LogoEmail } from './LogoEmail';
import type React from 'react';

export const EmailBody = ({ children }: { children: React.ReactNode }) => {
  return (
    <Container className="mobile:mt-0 mx-auto mt-8 w-full max-w-160 px-4">
      <LogoEmail />

      {children}
    </Container>
  );
};
