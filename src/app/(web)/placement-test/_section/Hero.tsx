'use client';

import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import { Button } from '@/components/ui/button';
import { PlacementQuestionSkillValues } from '@/db/schema';
import { replaceUnderscore, toTitleCase } from '@/lib/formatter';
import { cn } from 'cn';
import Image from 'next/image';
import React from 'react';
import { IoMdInformationCircle } from 'react-icons/io';
import { LuAlarmClock, LuBookOpenCheck } from 'react-icons/lu';
import { useGeneratePlacementQuestion } from '../_hook/userGeneratePlacementQuestion';
import { Loading } from '@/components/shared/Loading';

type HeroProps = {
  className?: string;
};

const Hero = ({ className }: HeroProps): React.JSX.Element => {
  const generateAction = useGeneratePlacementQuestion();

  return (
    <Bounded
      as={'section'}
      spacing="sm"
      className={cn('grid md:grid-cols-[1fr_2fr]', className)}
    >
      <div className="overflow-hidden">
        <Image
          src={'/placement-test.svg'}
          alt="Learn code image"
          width={400}
          height={400}
          className="mx-auto object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-y-4 md:gap-y-6">
        <div className="space-y-2">
          <SectionTitle as="h1" size="md" className="capitalize">
            find your english level
          </SectionTitle>
          <p>
            Let&apos;s find the right starting point for your English learning
            journey.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-center">
          <div className="accent-shadow space-y-2 rounded-lg border p-4">
            <p className="font-header text-fs-500 flex items-center justify-center gap-x-2 font-semibold">
              <span>
                <LuAlarmClock aria-hidden />
              </span>
              <span>Duration</span>
            </p>
            <p className="text-fs-500">45 mins</p>
          </div>

          <div className="accent-shadow space-y-2 rounded-lg border p-4">
            <p className="font-header text-fs-500 flex items-center justify-center gap-x-2 font-semibold">
              <span>
                <LuBookOpenCheck aria-hidden />
              </span>
              <span>Questions</span>
            </p>
            <p className="text-fs-500">20</p>
          </div>
        </div>

        <div className="space-y-2">
          <SectionTitle as="h2" size="sm">
            What you&apos;ll be tested on
          </SectionTitle>
          <div className="flex flex-wrap items-center gap-x-2">
            {PlacementQuestionSkillValues.map((p) => (
              <div key={p} className="rounded-sm border px-2 py-1">
                {toTitleCase(replaceUnderscore(p))}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="flex items-center gap-x-2">
            <span>
              <IoMdInformationCircle aria-hidden className="text-accent" />
            </span>
            <span>
              You can retake the placement test once every 30 days. Keep
              practicing and come back to see how much you've improved!
            </span>
          </p>

          {generateAction.isPending && (
            <p>
              Haru is generating your question. This can take a couple minutes.
            </p>
          )}

          <Button
            variant={'success'}
            className="w-full"
            disabled={generateAction.isPending}
            onClick={async () => generateAction.mutateAsync()}
          >
            {generateAction.isPending ? (
              <span className="flex gap-x-2">
                <Loading />
                Generating questions
              </span>
            ) : (
              <span>Start Test</span>
            )}
          </Button>
        </div>
      </div>
    </Bounded>
  );
};

export default Hero;
