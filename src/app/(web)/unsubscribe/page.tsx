'use client';

import Form from 'next/form';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import type React from 'react';
import { useActionState } from 'react';
import { handleUnsubscribeEmail } from '@/actions/unsubscribe.action';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { SubmitButton } from '@/components/shared/SubmitButton';

const initialFormState = {
  success: false,
  message: '',
};

const UnsubscribePage = (): React.JSX.Element => {
  const searchParams = useSearchParams();
  const email = searchParams.get('email')?.toString();

  const [state, actionFunction, isPending] = useActionState(
    handleUnsubscribeEmail,
    initialFormState,
  );

  return (
    <Bounded
      as={'main'}
      size="md"
      isCentered
      spacing="lg"
      className="flex min-h-dvh flex-col items-center justify-center gap-y-2 text-center"
    >
      <div className="space-y-2">
        <SectionTitle as="h1" size="md">
          Taking a little break?
        </SectionTitle>

        <p className="text-fs-500">
          No hard feelings. Sometimes our inboxes get a little too busy.
        </p>

        <Form action={actionFunction}>
          <input
            type="email"
            hidden
            aria-hidden
            defaultValue={email ?? ''}
            name="email"
          />
          <SubmitButton isPending={isPending}>Unsubscribe</SubmitButton>
        </Form>
      </div>

      {state.success ? <p>{state.message}</p> : <p>{state.message}</p>}

      <div className="relative h-64.75 w-50 overflow-hidden">
        <Image
          src={'/unsubscribe.svg'}
          alt="a bird resting on the mailbox"
          fill
          priority
          className="mx-auto object-cover"
          sizes="(max-width: 200px) 100vw 66vw"
        />
      </div>
    </Bounded>
  );
};

export default UnsubscribePage;
