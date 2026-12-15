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
import { EmailBody } from '../EmailBody';
import { EmailFooter } from '../EmailFooter';
import { EmailHeader } from '../EmailHeader';
import { EmailLinkButton } from '../EmailLinkButton';
import tailwindConfig from '../tailwind.config';

type ContactEmailProps = {
  name: string;
  email: string;
};

const ContactEmail = ({
  name,
  email,
}: ContactEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html className="dark">
        <EmailHeader title="We got your message" />

        <Body>
          <Preview>
            Thanks for reaching out. We&apos;ll get back to you soon.
          </Preview>

          <EmailBody>
            <Section>
              <Heading as="h1">You message&apos;ve reached us!</Heading>

              <Text>
                Hello <span className="font-semibold capitalize">{name}</span>,
                thanks for contacting HaruBloom! This is a quick note to let you
                know your message reached us safely.
              </Text>

              <Text>
                We read every message and usually reply within{' '}
                <span className="text-accent font-semibold">
                  5 business days
                </span>
                .
              </Text>

              <Text>
                Our reply will go to{' '}
                <span className="text-accent font-semibold">{email}</span>.
              </Text>

              <Text>While you wait, our FAQ may already have your answer</Text>
              <EmailLinkButton
                href="https://harubloom.space/faqs"
                label="Visit the FAQ"
              />
            </Section>
            <EmailFooter />
          </EmailBody>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default ContactEmail;

export const renderContactEmail = async ({
  name,
  email,
}: ContactEmailProps) => {
  return await render(ContactEmail({ name, email }));
};
