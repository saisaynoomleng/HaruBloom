import type { CallToAction } from '@/lib/types';
import { Button } from 'react-email';

export const EmailLinkButton = ({ label, href }: CallToAction) => {
  return (
    <Button
      className="bg-accent text-fs-400 block max-w-24 rounded-[3px] p-2.5 text-center font-bold text-black no-underline"
      href={href}
    >
      {label}
    </Button>
  );
};
