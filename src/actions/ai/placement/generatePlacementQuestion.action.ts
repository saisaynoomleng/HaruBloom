'use server';

import { and, desc, eq, inArray, lt } from 'drizzle-orm';
import { getUserAuth } from '@/actions/auth.action';
import db from '@/db';
import {
  PlacementAttemptTable,
  PlacementPassageTable,
  PlacementQuestionTable,
} from '@/db/schema';
import { PlacementQuestionAgent } from '../../../ai/agents/placement.agent';
import { PLACEMENT_PROMPT_VERSION } from '../../../ai/prompts/placement.prompt';
import { Blueprint } from '../../../ai/schemas/placement/blueprint.schema';
import { RUBRICS } from '../../../ai/schemas/placement/rubric.schema';

type GenerateResult =
  | { success: true; attemptId: string }
  | { success: false; errorMessage: string };

type Option = { key: 'a' | 'b' | 'c' | 'd'; text: string };

type Draft = {
  position: number;
  prompt: string;
  passageId: string | null;
  options: Option[] | null;
  acceptedAnswers: string[] | null;
};

const MODEL_ID = 'gpt-5.4-mini';
const TEST_MS = 45 * 60 * 1000;
const COOLDOWN_MS = 30 * 24 * 60 * 60 * 1000;
const STALE_MS = 10 * 60 * 1000;
const FAILED = 'Placement test generation failed. Please try again.';

// Shuffles the options and keeps the correct answer pointing at the same text
function choiceDraft(
  q: {
    position: number;
    prompt: string;
    options: Option[];
    correctKey: Option['key'];
  },
  passageId: string | null = null,
): Draft {
  const correct = q.options.find((o) => o.key === q.correctKey);
  if (!correct) throw new Error(`No correct option at position ${q.position}`);

  const shuffled = [...q.options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }

  const keys = ['a', 'b', 'c', 'd'] as const;
  const options = shuffled.map((o, i) => ({ key: keys[i]!, text: o.text }));
  const correctKey = keys[shuffled.indexOf(correct)]!;

  return {
    position: q.position,
    prompt: q.prompt,
    passageId,
    options,
    acceptedAnswers: [correctKey],
  };
}

function textDraft(
  q: { position: number; prompt: string; acceptedAnswers?: string[] },
  passageId: string | null = null,
): Draft {
  return {
    position: q.position,
    prompt: q.prompt,
    passageId,
    options: null,
    acceptedAnswers: q.acceptedAnswers ?? null,
  };
}

export const generatePlacementQuestion = async (): Promise<GenerateResult> => {
  let attemptId: string | undefined;

  try {
    const authData = await getUserAuth();
    if (!authData) return { success: false, errorMessage: 'Unauthorized' };
    const userId = authData.user.id;

    // TODO: reject users who are not on Basic or Pro

    // A generation that timed out never reached catch
    await db
      .update(PlacementAttemptTable)
      .set({ status: 'generation_failed' })
      .where(
        and(
          eq(PlacementAttemptTable.userId, userId),
          eq(PlacementAttemptTable.status, 'generating'),
          lt(PlacementAttemptTable.createdAt, new Date(Date.now() - STALE_MS)),
        ),
      );

    const [unfinished] = await db
      .select({
        id: PlacementAttemptTable.id,
        status: PlacementAttemptTable.status,
      })
      .from(PlacementAttemptTable)
      .where(
        and(
          eq(PlacementAttemptTable.userId, userId),
          inArray(PlacementAttemptTable.status, [
            'generating',
            'in_progress',
            'submitted',
            'grading',
            'grading_failed',
          ]),
        ),
      )
      .limit(1);

    if (unfinished) {
      if (unfinished.status === 'generating') {
        return {
          success: false,
          errorMessage: 'Your test is still being prepared.',
        };
      }
      return { success: true, attemptId: unfinished.id };
    }

    const [lastGraded] = await db
      .select({ gradedAt: PlacementAttemptTable.gradedAt })
      .from(PlacementAttemptTable)
      .where(
        and(
          eq(PlacementAttemptTable.userId, userId),
          eq(PlacementAttemptTable.status, 'graded'),
        ),
      )
      .orderBy(desc(PlacementAttemptTable.gradedAt))
      .limit(1);

    if (
      lastGraded?.gradedAt &&
      Date.now() < lastGraded.gradedAt.getTime() + COOLDOWN_MS
    ) {
      return {
        success: false,
        errorMessage: 'Your next test is not available yet.',
      };
    }

    // Claim the attempt before the slow LLM call
    const [attempt] = await db
      .insert(PlacementAttemptTable)
      .values({
        userId,
        status: 'generating',
        generationModel: MODEL_ID,
        promptVersion: PLACEMENT_PROMPT_VERSION,
      })
      .onConflictDoNothing()
      .returning({ id: PlacementAttemptTable.id });

    if (!attempt) {
      return {
        success: false,
        errorMessage: 'Your test is still being prepared.',
      };
    }
    const id = attempt.id;
    attemptId = id;

    const result = await PlacementQuestionAgent();
    if (!result) throw new Error('Agent returned nothing');

    const { reading, grammar, vocabulary, sentenceCorrection, writing } =
      result.output;

    const passages = reading.map((r) => ({
      id: crypto.randomUUID(),
      attemptId: id,
      content: r.passage,
    }));

    const drafts: Draft[] = [
      ...reading.flatMap((r, i) => {
        const passageId = passages[i]!.id;
        return [
          ...r.multipleChoice.map((q) => choiceDraft(q, passageId)),
          textDraft(r.shortAnswer, passageId),
        ];
      }),
      ...grammar.multipleChoice.map((q) => choiceDraft(q)),
      ...grammar.fillBlank.map((q) => textDraft(q)),
      ...vocabulary.multipleChoice.map((q) => choiceDraft(q)),
      ...vocabulary.fillBlank.map((q) => textDraft(q)),
      ...sentenceCorrection.questions.map((q) => textDraft(q)),
      ...writing.map((w) => textDraft(w.question)),
    ];

    const rows = Blueprint.map((slot) => {
      const draft = drafts.find((d) => d.position === slot.position);
      if (!draft) throw new Error(`Missing position ${slot.position}`);

      return {
        attemptId: id,
        passageId: draft.passageId,
        position: slot.position,
        skill: slot.skill,
        format: slot.format,
        cefrLevel: slot.level,
        maxPoints: slot.maxPoints,
        prompt: draft.prompt,
        multipleChoiceOptions: draft.options,
        acceptedAnswers: draft.acceptedAnswers,
        rubric:
          slot.format in RUBRICS
            ? RUBRICS[slot.format as keyof typeof RUBRICS]
            : null,
      };
    });

    const startedAt = new Date();

    // All three succeed or none do
    await db.batch([
      db.insert(PlacementPassageTable).values(passages),
      db.insert(PlacementQuestionTable).values(rows),
      db
        .update(PlacementAttemptTable)
        .set({
          status: 'in_progress',
          generationModel: result.modelId,
          startedAt,
          deadlineAt: new Date(startedAt.getTime() + TEST_MS),
        })
        .where(eq(PlacementAttemptTable.id, id)),
    ]);

    return { success: true, attemptId: id };
  } catch (error) {
    console.error('generatePlacementQuestion failed', error);

    if (attemptId) {
      await db
        .update(PlacementAttemptTable)
        .set({ status: 'generation_failed' })
        .where(eq(PlacementAttemptTable.id, attemptId))
        .catch((e) => console.error('Could not mark attempt as failed', e));
    }

    return { success: false, errorMessage: FAILED };
  }
};
