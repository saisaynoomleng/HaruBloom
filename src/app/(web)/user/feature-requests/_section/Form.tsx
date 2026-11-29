'use client';

import { FeatureRequestForm } from '@/components/forms/user/FeatureRequestForm';
import { useCreateFeatureRequest } from '@/hooks/user/feature-requests.hook';
import type React from 'react';

type UserFeatureRequestFormProps = {
  className?: string;
};

export const UserFeatureRequestForm = ({
  className,
}: UserFeatureRequestFormProps): React.JSX.Element => {
  const action = useCreateFeatureRequest();

  return (
    <FeatureRequestForm
      action={async (data) => await action.mutateAsync(data)}
    />
  );
};
