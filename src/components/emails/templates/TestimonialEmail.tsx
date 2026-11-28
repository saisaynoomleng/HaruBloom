import {
  Body,
  Heading,
  Html,
  Link,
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

type TestimonialEmailProps = {
  name: string;
};

const TestimonialEmail = ({
  name,
}: TestimonialEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title="Thank you for sharing your story" />

        <Body>
          <Preview>
            We received your testimonial. Our team will review it.
          </Preview>

          <EmailBody>
            <Section>
              <Heading as="h1">We received your testimonial</Heading>

              <Text>
                Hi{' '}
                <span className="text-accent font-semibold">
                  {toTitleCase(name)}
                </span>
                , thank you for sharing your testimonial! Words from learners
                like you mean a lot to us.
              </Text>

              <Text>
                Our team will review it first, and then decide whether to show
                it on HaruBloom. Not every testimonial can be published. If
                yours is published, your name, image, and text stay on the page
                unless your account is deleted.
              </Text>

              <Text>
                Want to change or remove it? Contact us at{' '}
                <Link
                  href="mailto:saileng9723@gmail.com"
                  className="text-accent"
                >
                  saileng9723@gmail.com
                </Link>{' '}
                anytime.
              </Text>
            </Section>

            <EmailFooter />
          </EmailBody>
        </Body>
      </Html>
    </Tailwind>
  );
};

export default TestimonialEmail;

export const renderTestimonialEmail = async ({
  name,
}: TestimonialEmailProps) => {
  return await render(TestimonialEmail({ name }));
};
