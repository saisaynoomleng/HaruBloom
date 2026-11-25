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

type Purpose = 'email-verification' | 'change-email' | 'forget-password';

type ValidationEmailProps = {
  expiresAt?: number;
  purpose: Purpose;
  otp: string;
};

const purposeText: Record<Purpose, string> = {
  'email-verification': 'verify your email and finish creating your account',
  'forget-password': 'reset your password',
  'change-email': 'confirm your new email address',
};

const ValidationEmail = ({ expiresAt, purpose, otp }: ValidationEmailProps) => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title="Your HaruBloom verification code" />

        <Body>
          <Preview>
            Use your code to continue. It expires in {`${expiresAt}`} minutes.
          </Preview>

          <EmailBody>
            <Section>
              <Heading as="h1">Verification Request</Heading>

              <Text>
                Hi, you asked to {purposeText[purpose]}. Enter this code to
                continue:
              </Text>

              <Section className="bg-accent/10 rounded-lg text-center tracking-[12px]">
                <Text className="text-accent text-2xl font-bold">{otp}</Text>
              </Section>

              <Text>
                This code expires in{' '}
                <span className="text-accent font-bold">
                  {`${expiresAt}`} minutes
                </span>
                . If you ask for a new code, this one stops working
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

export default ValidationEmail;

export const renderValidationEmail = async ({
  expiresAt = 15,
  purpose,
  otp,
}: ValidationEmailProps) => {
  return await render(ValidationEmail({ expiresAt, purpose, otp }));
};
