import type React from 'react';
import { Body, Text, Preview, render, Tailwind, Section } from 'react-email';
import tailwindConfig from '../tailwind.config';
import { EmailHeader } from '../EmailHeader';
import { EmailBody } from '../EmailBody';
import { EmailFooter } from '../EmailFooter';

type ReportIssueEmailProps = {
  name: string;
  title: string;
  email: string;
};

const ReportIssueEmail = ({
  name,
  email,
  title,
}: ReportIssueEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <EmailHeader title="We got your report" />

      <Body>
        <Preview>Thanks for letting us know. We'll look into it.</Preview>

        <EmailBody>
          <Section>
            <Text className="capitalize">
              Hello{' '}
              <span className="text-accent font-semibold capitalize">
                {name}
              </span>
              ,
            </Text>

            <Text>
              Thank you for reporting the issue. We know it's frustrating when
              something doesn't work.
            </Text>

            <Text>
              You reported:{' '}
              <span className="text-accent font-semibold capitalize">
                {title}
              </span>
            </Text>

            <Text>
              We'll look into it, and if we need more details, we'll write to
              you at <span className="text-accent font-semibold">{email}</span>.
              We usually reply within 5 business days.
            </Text>

            <Text>
              If you remember more details later, like what you were doing or a
              screenshot, just contact{' '}
              <span className="text-accent font-semibold">
                saileng9723@gmail.com
              </span>
              . It helps us fix things faster.
            </Text>
          </Section>

          <EmailFooter />
        </EmailBody>
      </Body>
    </Tailwind>
  );
};

export default ReportIssueEmail;

export const renderReportIssueEmail = async ({
  name,
  email,
  title,
}: ReportIssueEmailProps) => {
  return await render(ReportIssueEmail({ name, email, title }));
};
