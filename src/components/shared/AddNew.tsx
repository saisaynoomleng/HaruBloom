import type React from 'react';
import { Dialog, DialogHeader } from '../ui/dialog';

export type AddNewProps = {
  className?: string;
  title?: string;
  description?: string;
  content: React.ReactNode;
};

export const AddNew = () => {
  return (
    <Dialog>
      <DialogHeader></DialogHeader>
    </Dialog>
  );
};
