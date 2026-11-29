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
import { EmailBody } from '../EmailBody';
import { toTitleCase } from '@/lib/formatter';
import { EmailFooter } from '../EmailFooter';

type FeatureRequestEmailProps = {
  name: string;
  title: string;
};

const FeatureRequestEmail = ({
  name,
  title = 'add a punctuation',
}: FeatureRequestEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title="Thanks for your idea!" />

        <Body>
          <Preview>
            We got your feature request. Thank you for helping us improve.
          </Preview>

          <EmailBody>
            <Section>
              <Heading as="h1">We got your request!</Heading>

              <Text>
                Hi <span className="text-accent font-semibold">{name}</span>,
                thank you for sharing your idea with us! Your feature request
                has been received.
              </Text>

              <Text>
                You suggested:{' '}
                <span className="text-accent font-semibold">
                  {toTitleCase(title)}
                </span>
              </Text>

              <Text>
                We read every request. We can't promise every idea will be
                built, but your feedback helps us decide what comes next. We
                usually reply within 5 business days.
              </Text>

              <Text>
                Got more ideas? Send them anytime.{' '}
                <span className="text-accent font-semibold">HaruBloom</span>{' '}
                grows with its learners.
              </Text>

              <EmailFooter />
            </Section>
          </EmailBody>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default FeatureRequestEmail;

export const renderFeatureRequestEmail = async ({
  name,
  title,
}: FeatureRequestEmailProps) => {
  return await render(FeatureRequestEmail({ name, title }));
};
