import { Font, Head } from 'react-email';

export const EmailHeader = ({ title }: { title: string }) => {
  return (
    <Head>
      <title>{title}</title>

      <Font
        fontFamily="Verdana"
        fallbackFontFamily="Verdana"
        fontWeight={400}
        fontStyle="normal"
      />
    </Head>
  );
};
