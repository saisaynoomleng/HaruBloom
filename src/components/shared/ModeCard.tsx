import type { ALL_LEARNING_MODES_QUERY_RESULT } from '@/sanity/lib/types';
import type React from 'react';
import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';

type ModeCardProps = {
  className?: string;
  type?: 'form' | 'desc';
  detail: NonNullable<ALL_LEARNING_MODES_QUERY_RESULT>[number];
};

export const ModeCard = ({
  className,
  detail,
  type = 'form',
}: ModeCardProps): React.JSX.Element | null => {
  if (!detail) return null;

  const { title, excerpt, features, body, imageAlt, imageUrl } = detail;

  return type === 'form' ? (
    <div
      className={twMerge(
        clsx(
          'accent-shadow flex items-center gap-x-2 rounded-lg border-2 p-4',
          className,
        ),
      )}
    >
      <div>
        {imageUrl && (
          <Image
            src={urlFor(imageUrl).format('webp').url()}
            alt={imageAlt ?? ''}
            width={50}
            height={100}
            className="mx-auto h-25 max-w-full"
          />
        )}
      </div>

      <div>
        <p className="font-header text-fs-500 font-semibold uppercase">
          {title}
        </p>
        <p className="prune min-w-full" data-testid="excerpt">
          {excerpt}
        </p>
      </div>
    </div>
  ) : (
    <div
      className={twMerge(
        clsx('flex flex-col gap-y-2 rounded-lg border-2 p-4', className),
      )}
    >
      <p className="font-header text-fs-500 font-semibold uppercase">{title}</p>
      <p className="prune min-w-full" data-testid="body">
        {body}
      </p>
      <ul className="list-inside list-disc">
        {features?.map((feature) => (
          <li key={feature} data-testid="feature">
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};
