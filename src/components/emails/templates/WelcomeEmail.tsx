import type React from 'react';
import {
  Html,
  Body,
  Text,
  Tailwind,
  Preview,
  Section,
  Row,
  Column,
} from 'react-email';
import tailwindConfig from '../tailwind.config';
import { EmailHeader } from '../EmailHeader';
import { EmailBody } from '../EmailBody';

type WelcomeEmailProps = {
  name: string;
};

const WelcomeEmail = ({ name }: WelcomeEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title="Welcome to HaruBloom" />

        <Body>
          <Preview>Your account is ready. Here's how to start.</Preview>

          <EmailBody>
            <Section>
              <Text>
                Welcome to HaruBloom, {name}! Your account is ready, and Haru
                can&apos;t wait to chat with you.
              </Text>

              <ul className="flex flex-col gap-y-4">
                <li className="marker:text-accent">
                  Say hello to Haru, and choose how you want to practice: free
                  conversation, grammar and vocab, role-play, or test prep.
                </li>
                <li className="marker:text-accent">
                  Choose your correction style: gentle, detailed, or strict.
                </li>
                <li className="marker:text-accent">
                  Take the weekly level assessment so Haru knows your level.
                  It's optional.
                </li>
              </ul>

              <Text>
                Haru explains in English, and you can switch explanations to
                Burmese anytime.
              </Text>

              <Text>
                Small steps every day make a big difference. Finish your daily
                tasks, build your streak, and watch your English bloom, like a
                seed growing into a flower. Button: Start chatting
              </Text>
            </Section>
          </EmailBody>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default WelcomeEmail;
