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
import { EmailLinkButton } from '../EmailLinkButton';
import { EmailFooter } from '../EmailFooter';

type DeleteUserVerificationEmailProps = {
  name: string;
  url: string;
  expireAt?: number;
};

const DeleteUserVerificationEmail = ({
  name,
  url,
  expireAt = 15,
}: DeleteUserVerificationEmailProps): React.JSX.Element => {
  return (
    <Tailwind config={tailwindConfig}>
      <Html>
        <EmailHeader title="Confirm your account deletion" />
      </Html>

      <Body>
        <Preview>Click this link to confirm. It expires in 15 minutes.</Preview>

        <EmailBody>
          <Section>
            <Heading as="h1">Is it time to say Goodbye? </Heading>

            <Text>
              Hi <span className="text-accent font-semibold">{name}</span>, we
              received a request to permanently delete your HaruBloom account.
            </Text>

            <EmailLinkButton
              href={url}
              label="Click to confirm account deletion"
              className="bg-[#cd1c18] text-white"
            />

            <Text>
              This link expires in{' '}
              <span className="text-accent font-semibold">
                {expireAt} minutes
              </span>
              . Deleting your account is permanent and can&apos;t be undone.
              Your chats, summaries, flashcards, progress, and profile will all
              be deleted. Only your invoices (kept under your nickname) will
              remain.
            </Text>

            <Text>
              Didn&apos;t request this? Ignore this email and your account will
              stay as it is. Since someone may have access to your account,
              we&apos;d also suggest changing your password right away.
            </Text>
          </Section>

          <EmailFooter />
        </EmailBody>
      </Body>
    </Tailwind>
  );
};

export default DeleteUserVerificationEmail;

export const renderDeleteuserVerificationEmail = async ({
  name,
  url,
  expireAt = 15,
}: DeleteUserVerificationEmailProps) => {
  return await render(DeleteUserVerificationEmail({ name, url, expireAt }));
};
