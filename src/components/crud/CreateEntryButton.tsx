import { clsx, twMerge } from 'cn';
import type React from 'react';
import { FaPlus } from 'react-icons/fa';
import { Button } from '../ui/button';
import { DialogTrigger } from '../ui/dialog';

type CreateEntryButtonProps = {
  className?: string;
  label: string;
};

const CreateEntryButton = ({
  className,
  label,
}: CreateEntryButtonProps): React.JSX.Element => {
  return (
    <DialogTrigger asChild>
      <Button variant={'success'} className={twMerge(clsx('group', className))}>
        <span className="transition-transform duration-200 ease-in-out group-hover:rotate-360">
          <FaPlus aria-hidden />
        </span>
        <span>{label}</span>
      </Button>
    </DialogTrigger>
  );
};

export default CreateEntryButton;
