import { toTitleCase } from '@/lib/formatter';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoListOutline } from 'react-icons/io5';
import { Button } from '../ui/button';

type UserTodoListCardProps = {
  className?: string;
  name: string;
  total: number;
};

export const UserTodoListCard = ({
  className,
  name,
  total,
}: UserTodoListCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'border-input flex flex-col items-center justify-between rounded-lg border p-2',
          className,
        ),
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <div>
            <IoListOutline />
          </div>
          <p>{toTitleCase(name)}</p>
        </div>

        <p className="border-input border px-2">{total}</p>
      </div>

      <div className="flex justify-end gap-x-2">
        <Button>Edit</Button>
        <Button>Delete</Button>
      </div>
    </div>
  );
};
