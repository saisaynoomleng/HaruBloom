import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';

const NotFoundPage = (): React.JSX.Element => {
  return (
    <Bounded
      as={'main'}
      className="flex min-h-dvh flex-col items-center justify-center gap-y-2 text-center"
      spacing="lg"
      size="md"
      isCentered
    >
      <SectionTitle as="h1" size="lg">
        404.
      </SectionTitle>
      <p className="text-fs-500 md:text-fs-600">
        The resource you are looking for is not in our garden.
      </p>

      <Button asChild>
        <Link href={'/'}>Back to Home</Link>
      </Button>

      <div className="relative h-71.5 w-50 overflow-hidden">
        <Image
          src={'/notfound.svg'}
          alt="magnifying glass"
          fill
          priority
          sizes="(max-width: 200px) 100vw 66vw"
          className="object-cover"
        />
      </div>
    </Bounded>
  );
};

export default NotFoundPage;
