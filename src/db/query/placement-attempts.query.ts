import db from '..';

export const getPlacementAttemptQuery = async ({
  userId,
  attemptId,
}: {
  userId: string;
  attemptId: string;
}) => {
  const row = await db.query.PlacementAttemptTable.findFirst({
    columns: {
      id: true,
      status: true,
      currentPosition: true,
      startedAt: true,
      deadlineAt: true,
    },
    where: {
      userId,
      id: attemptId,
    },
  });

  return row ?? null;
};
export type GetPlacementAttemptResult = Awaited<
  ReturnType<typeof getPlacementAttemptQuery>
>;
