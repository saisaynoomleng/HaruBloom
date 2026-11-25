import type React from 'react';
import {
  Body,
  Html,
  Preview,
  render,
  Section,
  Tailwind,
  Text,
} from 'react-email';
import tailwindConfig from '../tailwind.config';
import { EmailHeader } from '../EmailHeader';
import { EmailBody } from '../EmailBody';
import { toTitleCase } from '@/lib/formatter';
import { EmailLinkButton } from '../EmailLinkButton';

type ContactEmailProps = {
  name: string;
  email: string;
};

const ContactEmail = ({
  name = 'sai',
  email = 'sai@mail.com',
}: ContactEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html className="dark">
        <EmailHeader title="We got your message" />

        <Body>
          <Preview>
            Thanks for reaching out. We'll get back to you soon.
          </Preview>

          <EmailBody>
            <Section>
              <Text>
                Hello {toTitleCase(name)}, thanks for contacting HaruBloom! This
                is a quick note to let you know your message reached us safely.
              </Text>

              <Text>
                We read every message and usually reply within 5 business days.
                Our reply will go to{' '}
                <span className="font-semibold">{email}</span>.
              </Text>

              <Text>While you wait, our FAQ may already have your answer</Text>
              <EmailLinkButton
                href="https://harubloom.space/faqs"
                label="Visit the FAQ"
              />
            </Section>
          </EmailBody>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default ContactEmail;

export const RenderContactEmail = async ({
  name,
  email,
}: ContactEmailProps) => {
  return await render(ContactEmail({ name, email }));
};
