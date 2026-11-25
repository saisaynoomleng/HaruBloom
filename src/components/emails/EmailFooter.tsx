import { env } from '@/lib/env/client';
import { Text, Section, Hr, Row, Column, Link, Img } from 'react-email';

const PEOPLE_URL =
  'https://cdn.sanity.io/images/7gsg8qpu/production/f3a4cd486e6133a242c1e194cc5c6c517ed24065-1344x260.svg';

export const EmailFooter = () => {
  return (
    <Section className="text-center text-xs">
      <Hr className="my-8" />

      <Section>
        <Img
          src={PEOPLE_URL}
          alt="people"
          width={640}
          height={120}
          className="w-160"
        />
      </Section>

      <Text className="text-xs">
        Haru is your personal English learning companion. Practice real
        conversations, improve your grammar, build vocabulary, and become more
        confident in English, one day at a time. Learn at your own pace. Grow
        with every conversation.
      </Text>

      <Section align="center" className="w-20">
        <Row align="left">
          <Column className="w-10 pr-4">
            <Link href="https://facebook.com/" className="inline-block">
              <Img
                src={env.NEXT_PUBLIC_FACEBOOK_LOGO_URL}
                alt="facebook logo"
                width={40}
                height={40}
                className="block border-none"
              />
            </Link>
          </Column>

          <Column className="w-10">
            <Link href="https://linkedin.com/" className="inline-block">
              <Img
                src={env.NEXT_PUBLIC_LINKEDIN_LOGO_URL}
                alt="facebook logo"
                width={40}
                height={40}
                className="block border-none"
              />
            </Link>
          </Column>
        </Row>
      </Section>
    </Section>
  );
};
