import 'dotenv/config';
import { env } from '@/lib/env/client';
import type React from 'react';
import { Section, Img, Hr } from 'react-email';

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
