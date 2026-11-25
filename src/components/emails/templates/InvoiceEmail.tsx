import type React from 'react';
import {
  Html,
  Tailwind,
  Section,
  Body,
  Preview,
  Text,
  Row,
  Column,
  render,
  Heading,
} from 'react-email';
import tailwindConfig from '../tailwind.config';
import { EmailHeader } from '../EmailHeader';
import {
  formatDateUS,
  formatPriceInUSD,
  formatPriceInUSDInCent,
} from '@/lib/formatter';
import { EmailBody } from '../EmailBody';
import { EmailFooter } from '../EmailFooter';

type Plan = 'basic' | 'pro';

type InvoiceEmailProps = {
  invoiceNumber: string;
  amount: number;
  plan: Plan;
  name: string;
  renewalDate: Date | string;
  periodStart: Date | string;
  periodEnd: Date | string;
};

const InvoiceEmail = ({
  invoiceNumber,
  amount,
  plan,
  name,
  renewalDate,
  periodStart,
  periodEnd,
}: InvoiceEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title={`Your HaruBloom invoice ${invoiceNumber}`} />
      </Html>

      <Body>
        <Preview>
          Your payment of {formatPriceInUSD(amount)} for {plan} was received.
        </Preview>

        <EmailBody>
          <Section>
            <Heading as="h1">Your inovice is here!</Heading>
            <Text>
              Hi {name}, thank you for your payment. Here's your invoice for
              HaruBloom.
            </Text>

            <Section>
              <Row>
                <Column>Invoice Number</Column>
                <Column align="right" className="font-semibold">
                  {invoiceNumber}
                </Column>
              </Row>

              <Row className="bg-black/10">
                <Column>Date</Column>
                <Column align="right" className="font-semibold">
                  {formatDateUS(new Date())}
                </Column>
              </Row>

              <Row>
                <Column>Plan</Column>
                <Column align="right" className="font-semibold capitalize">
                  {plan}
                </Column>
              </Row>

              <Row className="bg-black/10">
                <Column>Billing Period</Column>
                <Column align="right" className="font-semibold">
                  {formatDateUS(periodStart)}-{formatDateUS(periodEnd)}
                </Column>
              </Row>

              <Row>
                <Column>Amount Paid</Column>
                <Column align="right" className="font-semibold">
                  {formatPriceInUSDInCent(amount)}
                </Column>
              </Row>
            </Section>

            <Text>
              Auto-renew on: Your plan will renew on {formatDateUS(renewalDate)}
              , and we'll remind you 7 days before. Your plan runs until{' '}
              <span className="text-accent font-semibold">
                {formatDateUS(periodEnd)}
              </span>
              . If anything on this invoice looks wrong, contact us at{' '}
              <span className="text-accent">saileng9723@gmail.com</span>.
            </Text>
          </Section>

          <EmailFooter />
        </EmailBody>
      </Body>
    </Tailwind>
  );
};

export default InvoiceEmail;

export const renderInvoiceEmail = async ({
  name,
  periodEnd,
  periodStart,
  amount,
  renewalDate,
  invoiceNumber,
  plan,
}: InvoiceEmailProps) => {
  return await render(
    InvoiceEmail({
      name,
      periodEnd,
      periodStart,
      amount,
      renewalDate,
      invoiceNumber,
      plan,
    }),
  );
};
