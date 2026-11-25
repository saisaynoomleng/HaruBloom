import { Head } from 'react-email';

export const EmailHeader = ({ title }: { title: string }) => {
  return (
    <Head>
      <title>{title}</title>
    </Head>
  );
};
