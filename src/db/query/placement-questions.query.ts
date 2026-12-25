import db from '..';

export const getPlacementQuestionQuery = async ({
  attemptId,
  position,
}: {
  attemptId: string;
  position: number;
}) => {
  const row = await db.query.PlacementQuestionTable.findFirst({
    columns: {
      id: true,
      position: true,
      prompt: true,
      multipleChoiceOptions: true,
      maxPoints: true,
      format: true,
      skill: true,
    },
    with: {
      passage: {
        columns: {
          id: true,
          content: true,
        },
      },
    },
    where: { attemptId, position },
  });

  return row ?? null;
};
export type GetPlacementQuestionResult = Awaited<
  ReturnType<typeof getPlacementQuestionQuery>
>;
