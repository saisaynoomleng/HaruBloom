import 'dotenv/config';
import type React from 'react';
import { Hr, Img, Section } from 'react-email';
import { env } from '@/lib/env/client';

export const LogoEmail = (): React.JSX.Element => {
  return (
    <Section>
      <Img
        src={env.NEXT_PUBLIC_LOGO_URL}
        alt="haru bloom logo"
        width={200}
        height={32}
        className="mx-auto"
      />
      <Hr className="my-8" />
    </Section>
  );
};
