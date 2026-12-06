import { SubmissionReview } from '@/entities/submission';
import { assignmentTitle } from '@/entities/assignment';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, EmptyState, Row, Stack, Heading, Badge, Text } from '@/shared/ui';
import { reviewOrigin, reviewRows } from './review-context';
import type { IPortalContext } from './types';
export const ReviewView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale, label } = useLocale();
  const row = ctx.data.submission.rows.find((row) => row.id === ctx.itemId);
  const assignment = ctx.data.assignment.rows.find((item) => item.id === row?.assignmentId);
  if (ctx.role !== 'teacher' || !row || !assignment)
    return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const origin = reviewOrigin(ctx);
  const queue = reviewRows(ctx, origin.filter, origin.courseId, origin.search, locale);
  const order = origin.order.length ? origin.order : queue.map((item) => item.id);
  const index = order.indexOf(row.id);
  const previousId = order
    .slice(0, Math.max(index, 0))
    .reverse()
    .find((id) => queue.some((item) => item.id === id));
  const nextId = order
    .slice(index + 1)
    .find((id) => id !== row.id && queue.some((item) => item.id === id));
  const previous = queue.find((item) => item.id === previousId);
  const next = queue.find((item) => item.id === nextId);
  const open = (id: string, assignmentId: string) => {
    const assignment = ctx.data.assignment.rows.find((item) => item.id === assignmentId);
    if (assignment) ctx.go('review-work', id, assignment.courseId);
  };
  return (
    <Stack>
      <Heading level={2}>{assignmentTitle(assignment, locale)}</Heading>
      <Row justify="between">
        <Row>
          <Heading level={2} size="sm">
            {t('reviewQueue')} · {queue.length}
          </Heading>
          <Badge
            tone={
              row.status === 'submitted' || row.status === 'revision'
                ? 'warning'
                : row.status === 'accepted'
                  ? 'positive'
                  : 'neutral'
            }
            icon={
              row.status === 'submitted' ? 'clock' : row.status === 'accepted' ? 'check' : 'info'
            }
          >
            {label(row.status)}
          </Badge>
        </Row>
        <Row>
          {previous && (
            <Button tone="secondary" onClick={() => open(previous.id, previous.assignmentId)}>
              {t('previousWork')}
            </Button>
          )}
          {next && (
            <Button
              tone="secondary"
              trailingIcon="arrow"
              onClick={() => open(next.id, next.assignmentId)}
            >
              {t('nextWork')}
            </Button>
          )}
        </Row>
      </Row>
      <SubmissionReview
        key={row.id}
        row={row}
        maximum={assignment.maxPoints}
        reviewRequest={{
          answer: row.answer,
          criteria: readText(assignment.criteria, locale),
          instructions: readText(assignment.instructions, locale),
          policy: assignment.policy,
          sources: ctx.data.material.rows
            .filter(
              (source) =>
                source.courseId === assignment.courseId && source.published && source.aiAllowed,
            )
            .map((source) => ({
              id: source.id,
              title: readText(source.title, locale),
              text: readText(source.body, locale),
            })),
        }}
        criteria={<Text>{readText(assignment.criteria, locale)}</Text>}
        onSave={(work) => ctx.run(() => ctx.data.submission.save(work))}
      />
    </Stack>
  );
};
