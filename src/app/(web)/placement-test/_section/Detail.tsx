import { Bounded } from '@/components/shared/Bounded';
import { SectionTitle } from '@/components/shared/SectionTitle';
import React from 'react';

const OVERVIEW_LIST = [
  '20 questions covering different English skills.',
  '45 minutes to complete the test.',
  '5 sections: Reading, Grammar, Vocabulary, Sentence Correction, and Writing.',
  'CEFR assessment: A1 to C2.',
];

const GUIDELINE_LIST = [
  `Work independently. Don't use dictionaries, translators, AI tools, or other external help. We want to understand your actual English ability.`,
  'Read carefully. Questions come in different formats, including multiple choice, fill-in-the-blank, short answers, sentence correction, and writing.',
  'Manage your time. You have 45 minutes for the entire test. Keep an eye on the timer and make sure you have enough time for the writing section.',
  `Answer every question. Try your best, even if you're unsure about an answer. Don't leave questions blank.`,
  'Review before submitting. You can review and change your answers before submitting your test.',
  'Submit before time runs out. Your test will be automatically submitted when the 45-minute timer expires.',
];

const NOTE_LIST = [
  'Your timer starts when you begin the test. It does not pause, even if you close the page.',
  'Answer each question to move to the next one.',
  'Your test progress is saved as you work.',
  'You cannot go back to change an answer.',
  'When time runs out, your test is submitted automatically. Unanswered questions score zero.',
  'You can take the test once every 30 days, counted from when your result is ready.',
  'Once submitted, you cannot change your answers.',
  'Your results will include an estimated CEFR English proficiency level.',
];

const Detail = (): React.JSX.Element => {
  return (
    <Bounded as={'section'} spacing="sm">
      <div className="space-y-4">
        <SectionTitle as="h2">Before you start</SectionTitle>
        <p>
          Ready to discover your English level? This placement test helps us
          understand your current English skills and find the right learning
          path for you.
        </p>
      </div>

      <div className="space-y-4">
        <SectionTitle as="h3">Test Overview</SectionTitle>
        <ul className="flower-list space-y-2">
          {OVERVIEW_LIST.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-4">
        <SectionTitle as="h3">Test Guidelines</SectionTitle>
        <ol className="list-inside list-decimal space-y-2">
          {GUIDELINE_LIST.map((l) => (
            <li key={l} className="marker:text-accent">
              {l}
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-2">
        <SectionTitle as="h3">Important Notes</SectionTitle>
        <ul className="flower-list">
          {NOTE_LIST.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-2">
        <SectionTitle as="h3">A Little reminder</SectionTitle>
        <p>
          Don&apos;t worry about getting everything right. Some questions are
          intentionally challenging to help us understand your current level.
        </p>
        <p>Just do your best, every step counts.</p>
      </div>
    </Bounded>
  );
};

export default Detail;
