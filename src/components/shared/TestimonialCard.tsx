import type { Media } from '@/lib/types';
import type React from 'react';
import { clsx, twMerge } from 'cn';
import Image from 'next/image';
import { toTitleCase } from '@/lib/formatter';

type TestimonialCardProps = {
  className?: string;
  media: Media;
  userMedia: Media;
  body: string;
  userName: string;
  level: string;
};

export const TestimonialCard = ({
  className,
  userMedia,
  media,
  body,
  userName,
  level,
}: TestimonialCardProps): React.JSX.Element => {
  return (
    <div
      className={twMerge(
        clsx(
          'primary-shadow flex w-125 flex-col gap-y-4 rounded-lg border-2 px-4 py-4 md:px-6',
          className,
        ),
      )}
    >
      <div className="relative aspect-square h-15 w-15">
        <Image
          priority
          src={media.src}
          alt={media.alt}
          fill
          sizes="(max-width: 60px) 5vw"
          className="mx-auto object-cover"
        />
      </div>

      <p className="prose min-w-full" data-testid="body">
        {body}
      </p>

      <div className="flex items-center gap-x-2">
        <div className="relative aspect-square h-15 w-15">
          <Image
            data-testid="userImage"
            priority
            src={userMedia.src}
            alt={userMedia.alt}
            fill
            sizes="(max-width: 60px) 5vw"
            className="mx-auto object-cover"
          />
        </div>

        <div className="space-y-2">
          <p>{toTitleCase(userName)}</p>
          <p>{level}</p>
        </div>
      </div>
    </div>
  );
};
