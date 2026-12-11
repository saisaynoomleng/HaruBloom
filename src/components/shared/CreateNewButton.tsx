import React from 'react';
import { Button } from '../ui/button';
import { FaPlus } from 'react-icons/fa';
import { clsx, twMerge } from 'cn';
import { DialogTrigger } from '../ui/dialog';

type CreateNewButtonProps = {
  className?: string;
  label: string;
};

const CreateNewButton = ({
  className,
  label,
}: CreateNewButtonProps): React.JSX.Element => {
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

export default CreateNewButton;
