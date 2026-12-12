import type React from 'react';
import { Button } from '../ui/button';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';

type AddToFeaturedDocumentButtonProps = {
  addAction: () => void;
  removeAction: () => void;
  isFav: boolean;
};

export const AddToFeaturedDocumentButton = ({
  isFav,
  addAction,
  removeAction,
}: AddToFeaturedDocumentButtonProps): React.JSX.Element => {
  return isFav ? (
    <Button onClick={removeAction} variant={'destructive'}>
      <span className="sr-only">remove from featured</span>
      <span>
        <FaHeart aria-hidden className="text-accent size-6" />
      </span>
    </Button>
  ) : (
    <Button onClick={addAction} variant={'destructive'}>
      <span className="sr-only">add to featured</span>
      <FaRegHeart aria-hidden className="text-accent size-6" />
    </Button>
  );
};
