import {
  Body,
  Html,
  render,
  Tailwind,
  Preview,
  Section,
  Text,
  Heading,
} from 'react-email';
import tailwindConfig from '../tailwind.config';
import { EmailHeader } from '../EmailHeader';
import { EmailBody } from '../EmailBody';
import { EmailFooter } from '../EmailFooter';
import { toTitleCase } from '@/lib/formatter';
import { EmailLinkButton } from '../EmailLinkButton';

type ActivationEmailProps = {
  name: string;
  url: string;
  expireAt?: number;
};

const ActivationEmail = ({
  name = 'sai',
  url = 'asdf',
  expireAt = 15,
}: ActivationEmailProps) => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title="Your HaruBloom verification code" />

        <Body>
          <Preview>Verify your email</Preview>

          <EmailBody>
            <Section>
              <Heading as="h1" className="text-center">
                We are almost there!
              </Heading>

              <Text>
                Hi{' '}
                <span className="text-accent font-semibold">
                  {toTitleCase(name)}
                </span>
                , thank you for signing up for HaruBloom. To verify your
                account, we just need to confirm your email address.
              </Text>

              <EmailLinkButton href={url} label="Verify your email" />

              <Text>
                This URL expires in{' '}
                <span className="text-accent font-bold">
                  {`${expireAt}`} minutes
                </span>
                .
              </Text>

              <Text>
                Didn&apos;t ask for this? You can ignore this email, and nothing
                will change unless the code is entered. Please never share this
                code with anyone. HaruBloom will never ask you for it.
              </Text>
            </Section>

            <EmailFooter />
          </EmailBody>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default ActivationEmail;

export const renderActivationEmail = async ({
  expireAt = 15,
  name,
  url,
}: ActivationEmailProps) => {
  return await render(ActivationEmail({ expireAt, name, url }));
};
