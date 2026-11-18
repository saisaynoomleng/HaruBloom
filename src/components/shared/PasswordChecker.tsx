import { passwordRules } from '@/lib/helper';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoCheckmark, IoClose } from 'react-icons/io5';

type PasswordCheckerProps = {
  className?: string;
  password: string;
};

export const PasswordChecker = ({
  className,
  password,
}: PasswordCheckerProps): React.JSX.Element => {
  return (
    <ul
      className={twMerge(clsx('flex flex-col gap-y-2 md:gap-y-4', className))}
    >
      {passwordRules.map((rule) => {
        const passed = rule.test(password);

        return (
          <li
            key={rule.id}
            className={clsx(
              'text-fs-500 flex items-center gap-x-2',
              passed ? 'text-brand-success' : 'text-brand-error',
            )}
          >
            {passed ? (
              <span>
                <IoCheckmark />
              </span>
            ) : (
              <span>
                <IoClose />
              </span>
            )}
            <span>{rule.label}</span>
          </li>
        );
      })}
    </ul>
  );
};
