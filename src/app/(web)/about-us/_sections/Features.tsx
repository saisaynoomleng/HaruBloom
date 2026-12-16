import { GoCheckbox } from 'react-icons/go';
import { Textbox } from '@/components/shared/Textbox';
import type { ABOUT_PAGE_QUERY_RESULT } from '@/sanity/lib/types';

const ALL_FEATURES = [
  'Talk at your level. Haru adapts to your CEFR level, so it’s never too easy or too hard.',
  'Corrections your way. Choose Soft Breeze(gentle), Pruning Shears(detailed), or Sunlight(strict) feedback.',
  'Explanations in Burmese. Stuck? Switch the explanation language anytime.',
  'Prepare for your exam. Practice for IELTS, TOEFL, and Duolingo',
  'Know where you stand. A weekly check-in keeps your level up to date.',
];

export const Features = (
  props: Pick<NonNullable<ABOUT_PAGE_QUERY_RESULT>, 'page'>,
) => {
  if (!props) return null;

  const { page } = props;

  return (
    <div className="grid gap-y-4 md:grid-cols-2 md:gap-x-6">
      <div className="grid grid-cols-2 gap-4">
        <Textbox accent className="flex flex-col gap-y-2 text-center">
          <p className="text-fs-500">{page.levels.total} Levels</p>
          <p>
            {page.levels.titles.map((level, i) => {
              const isLast = i === page.levels.total - 1;

              return (
                <span key={level} className="uppercase">
                  {level}
                  {isLast ? '' : ', '}
                </span>
              );
            })}
          </p>
        </Textbox>

        <Textbox accent className="flex flex-col gap-y-2 text-center">
          <p className="text-fs-500">{page.styles.total} Styles</p>
          <p>
            {page.styles.titles.map((level, i) => {
              const isLast = i === page.styles.total - 1;

              return (
                <span key={level} className="capitalize">
                  {level}
                  {isLast ? '' : ', '}
                </span>
              );
            })}
          </p>
        </Textbox>

        <Textbox accent className="flex flex-col gap-y-2 text-center">
          <p className="text-fs-500">{page.languages.total} Languages</p>
          <p>
            {page.languages.titles.map((level, i) => {
              const isLast = i === page.languages.total - 1;

              return (
                <span key={level} className="capitalize">
                  {level}
                  {isLast ? '' : ', '}
                </span>
              );
            })}
          </p>
        </Textbox>

        <Textbox accent className="flex flex-col gap-y-2 text-center">
          <p className="text-fs-500">{page.mode.total} Modes</p>
          <p>
            {page.mode.titles.map((level, i) => {
              const isLast = i === page.mode.total - 1;

              return (
                <span key={level} className="capitalize">
                  {level}
                  {isLast ? '' : ', '}
                </span>
              );
            })}
          </p>
        </Textbox>
      </div>

      <ul className="flex flex-col gap-y-2">
        {ALL_FEATURES.map((feature) => (
          <li key={feature} className="flex items-center gap-x-2">
            <span>
              <GoCheckbox aria-hidden className="text-brand-success" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
