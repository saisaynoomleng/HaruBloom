import type React from 'react';
import {
  Body,
  Heading,
  Html,
  Preview,
  render,
  Section,
  Tailwind,
  Text,
} from 'react-email';
import tailwindConfig from '../tailwind.config';
import { EmailHeader } from '../EmailHeader';
import { EmailLinkButton } from '../EmailLinkButton';
import { EmailBody } from '../EmailBody';
import { UnsubscribeEmailLink } from '../UnsubscribeEmailLink';
import { EmailFooter } from '../EmailFooter';

const NewsletterEmail = ({ email }: { email: string }): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title={`You're in! Welcome to the HaruBloom newsletter`} />

        <Body>
          <Preview>Thanks for subscribing. Here's what to expect.</Preview>

          <EmailBody>
            <Section>
              <Heading as="h1">Newsletter</Heading>

              <Text>
                Hi there, thank you for subscribing to the HaruBloom newsletter!
                We're happy to have you with us.
              </Text>

              <Text>
                You&apos;ll hear from us when we launch new features and share
                updates about HaruBloom. We only write when we have something
                worth your time.
              </Text>

              <Text>
                Want to start improving your English today? Chat with Haru for
                free, anytime, at your own pace.
              </Text>

              <EmailLinkButton
                href="https://harubloom.space/chat"
                label="Chat with Haru"
              />
            </Section>
            <EmailFooter />
          </EmailBody>

          <UnsubscribeEmailLink email={email} />
        </Body>
      </Html>
    </Tailwind>
  );
};

export default NewsletterEmail;

export const renderNewsletterEmail = async ({ email }: { email: string }) => {
  return await render(NewsletterEmail({ email }));
};
