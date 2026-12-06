import { passportSummary } from '@/entities/assistant';
import type { ISubmission } from '@/entities/submission';
import type { IPortalContext } from './types';
export const submissionPassport = (
  ctx: IPortalContext,
  assignmentId: string,
  policy: string,
): NonNullable<ISubmission['disclosure']> => {
  const events = ctx.data.assistant.rows.filter(
    (row) => row.studentId === ctx.identity.userId && row.assignmentId === assignmentId,
  );
  const summary = passportSummary(events);
  const references = [
    ...new Map(
      events
        .filter(
          (row) =>
            row.decision === 'allowed' || (row.decision === undefined && row.kind !== 'blocked'),
        )
        .flatMap((row) => row.references ?? [])
        .map((ref) => [
          `${ref.id}/${ref.version}`,
          { id: ref.id, title: ref.title, version: ref.version },
        ]),
    ).values(),
  ];
  return { ...summary, policy, at: '', references };
};
