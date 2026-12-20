import { clsx, twMerge } from 'cn';
import Link from 'next/link';
import type React from 'react';
import { MdOutlineFormatListBulleted } from 'react-icons/md';
import { formatDateUS } from '@/lib/formatter';
import type { ActionResponse } from '@/lib/types';
import type { EditBloomlistFormInput } from '@/lib/validations.schema';
import { DeleteEntry } from '../crud/DeleteEntry';
import { EditBloomlistForm } from '../forms/user/bloomlist/EditBloomlistForm';
import { Button } from '../ui/button';

type UserBloomlistCardProps = {
  className?: string;
  id: string;
  name: string;
  totalTodos: number;
  createdAt: Date | string;
  editAction: (data: EditBloomlistFormInput) => Promise<ActionResponse>;
  deleteAction: (id: string) => Promise<ActionResponse>;
};

export const UserBloomlistCard = ({
  className,
  id,
  name,
  totalTodos,
  createdAt,
  deleteAction,
  editAction,
}: UserBloomlistCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'accent-shadow grid grid-cols-4 items-center rounded-md border p-2',
          className,
        ),
      )}
    >
      <div className="flex items-center gap-x-1">
        <MdOutlineFormatListBulleted aria-hidden />
        <p>{name}</p>
      </div>

      <p>
        Total todos:{' '}
        <span className="text-accent font-semibold">{totalTodos}</span>
      </p>

      <p>Created On: {formatDateUS(createdAt)}</p>

      <div className="flex items-center gap-x-2 place-self-end">
        <Button asChild>
          <Link href={`/user/bloomlist/${id}`}>Preview</Link>
        </Button>

        <EditBloomlistForm
          name={name}
          id={id}
          action={(data) => editAction(data)}
        />

        <DeleteEntry action={async () => deleteAction(id)} />
      </div>
    </div>
  );
};
