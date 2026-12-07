import type { IKeyFact } from '@/shared/ui';
import { AssignmentTile, assignmentTitle, Deadline } from '@/entities/assignment';
import { PolicySummary } from '@/entities/assistant';
import { readText } from '@/shared/lib/data';
import { sentencePreview } from '@/shared/lib/text';
import { useLocale } from '@/shared/project';
import { Badge, IconButton, Row, SourcePreview, Stack, Text, KeyFacts } from '@/shared/ui';
import type { IPortalContext } from './types';
import type { assignmentQueue } from './assignment-queue';
export const AssignmentCard = ({
  ctx,
  item,
}: {
  ctx: IPortalContext;
  item: ReturnType<typeof assignmentQueue>[number];
}) => {
  const { t, label, locale } = useLocale();
  const { row, work, state } = item;
  const course = ctx.data.course.rows.find((course) => course.id === row.courseId);
  const onOpen = () => ctx.go('assignment', row.id, row.courseId);
  const facts: IKeyFact[] = [
    {
      label: t('due'),
      value: (
        <Deadline
          value={row.due}
          active={ctx.role === 'teacher' || ['revision', 'draft', 'notStarted'].includes(state)}
        />
      ),
      icon: 'calendar',
    },
    {
      label: t(work?.status === 'accepted' ? 'grade' : 'maxPoints'),
      value: work?.status === 'accepted' ? `${work.grade}/${row.maxPoints}` : row.maxPoints,
      icon: 'chart',
      tone: work?.status === 'accepted' ? 'positive' : 'accent',
    },
  ];
  return (
    <AssignmentTile
      item={row}
      onOpen={onOpen}
      openLabel={`${t('openAssignment')}: ${assignmentTitle(row, locale)}`}
      context={<Text size="sm">{course && readText(course.title, locale)}</Text>}
      meta={
        <Row>
          <Badge
            tone={
              state === 'accepted' || state === 'published'
                ? 'positive'
                : state === 'revision'
                  ? 'warning'
                  : state === 'submitted'
                    ? 'accent'
                    : 'neutral'
            }
          >
            {label(state)}
          </Badge>
          <PolicySummary value={row.policy} compact />
        </Row>
      }
      openAction={
        ctx.role === 'student' && state === 'revision' ? (
          <IconButton icon="edit" label={t('reviseWork')} onClick={onOpen} />
        ) : undefined
      }
      footer={<KeyFacts compact plain items={facts} />}
    >
      <Stack compact>
        <SourcePreview
          tone="accent"
          text={sentencePreview(readText(row.instructions, locale), locale, 1)}
        />
        {work?.feedback && state !== 'revision' && (
          <Text size="sm" strong>
            {t('feedbackAvailable')}
          </Text>
        )}
      </Stack>
    </AssignmentTile>
  );
};
