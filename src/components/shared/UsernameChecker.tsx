import { usernameRules } from '@/lib/helper';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoCheckmark, IoClose } from 'react-icons/io5';

type UsernameCheckerProps = {
  className?: string;
  username: string;
};

export const UsernameChecker = ({
  className,
  username,
}: UsernameCheckerProps): React.JSX.Element => {
  return (
    <ul
      className={twMerge(clsx('flex flex-col gap-y-2 md:gap-y-4', className))}
    >
      {usernameRules.map((rule) => {
        const passed = rule.test(username);

        return (
          <li
            key={rule.id}
            className={clsx(
              'text-fs-500 flex items-center gap-x-2',
              passed ? 'text-brand-success' : 'text-brand-error',
            )}
          >
            <span>{passed ? <IoCheckmark /> : <IoClose />}</span>
            <span>{rule.label}</span>
          </li>
        );
      })}
    </ul>
  );
};
