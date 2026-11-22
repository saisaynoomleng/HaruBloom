import { toTitleCase } from '@/lib/formatter';
import { clsx, twMerge } from 'cn';
import type React from 'react';
import { IoListOutline } from 'react-icons/io5';
import { Button } from '../ui/button';
import { EditTodoListForm } from '../forms/user/todo/EditTodoListForm';
import type {
  DeleteTodoListFormInput,
  EditTodoListFormInput,
} from '@/lib/zod-schema';
import type { ActionResponse } from '@/lib/types';
import { DeleteTodoListForm } from '../forms/user/todo/DeleteTodoListForm';

type UserTodoListCardProps = {
  className?: string;
  name: string;
  id: string;
  editAction: (
    data: EditTodoListFormInput,
  ) => Promise<ActionResponse<EditTodoListFormInput>>;
  deleteAction: (
    data: DeleteTodoListFormInput,
  ) => Promise<ActionResponse<DeleteTodoListFormInput>>;
};

export const UserTodoListCard = ({
  className,
  name,
  id,
  editAction,
  deleteAction,
}: UserTodoListCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'border-input accent-shadow flex flex-col gap-y-4 rounded-lg border p-2',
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

        <div className="flex justify-end gap-x-2">
          <EditTodoListForm action={editAction} list={{ name, id }} />
          <DeleteTodoListForm action={deleteAction} list={{ name, id }} />
        </div>
      </div>
    </div>
  );
};
