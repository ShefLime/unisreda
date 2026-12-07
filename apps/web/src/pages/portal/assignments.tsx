import type { IKeyFact } from '@/shared/ui';
import { PublicationActions } from './publication-actions';

import { ContentSection } from '@/shared/ui';
import { submissionPassport } from './submission-passport';
import { TopicPicker } from './topic-picker';
import { useState } from 'react';
import { AssignmentEditor, Deadline } from '@/entities/assignment';
import { PolicySelect } from '@/entities/assistant';
import { SubmissionEditor, SubmissionPassport } from '@/entities/submission';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import {
  IconButton,
  Button,
  Card,
  EmptyState,
  Row,
  Stack,
  Text,
  KeyFacts,
  LearningContent,
} from '@/shared/ui';
import type { IPortalContext } from './types';

export const AssignmentForm = ({ ctx }: { ctx: IPortalContext }) => {
  const { t } = useLocale();
  const initial = ctx.data.assignment.rows.find((row) => row.id === ctx.itemId);
  const course = ctx.data.course.rows.find((row) => row.id === ctx.courseId);
  const [policy, setPolicy] = useState(initial?.policy ?? course?.policy ?? 'study');
  const [topicId, setTopicId] = useState(
    initial?.topicId ?? course?.program?.[0]?.topics[0]?.id ?? '',
  );
  if (ctx.role !== 'teacher') return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  return (
    <Card>
      <Stack>
        <TopicPicker course={course} value={topicId} onChange={setTopicId} />
        <AssignmentEditor
          initial={initial}
          courseId={ctx.courseId}
          policy={policy}
          policyControl={<PolicySelect value={policy} onChange={setPolicy} />}
          onSave={(row) => ctx.run(() => ctx.data.assignment.save({ ...row, topicId }))}
          onCancel={() => ctx.go('assignments', '', ctx.courseId)}
        />
      </Stack>
    </Card>
  );
};
export const AssignmentView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [celebrate, setCelebrate] = useState(false);
  const row = ctx.data.assignment.rows.find(
    (row) => row.id === ctx.itemId && (ctx.role === 'teacher' || row.published),
  );
  if (!row) return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const work = ctx.data.submission.rows.find(
    (item) => item.assignmentId === row.id && item.studentId === ctx.identity.userId,
  );
  const facts: IKeyFact[] = [
    {
      label: t('due'),
      value: (
        <Deadline
          value={row.due}
          active={ctx.role === 'teacher' || !work || ['revision', 'draft'].includes(work.status)}
        />
      ),
      icon: 'calendar',
    },
    { label: t('maxPoints'), value: row.maxPoints, icon: 'chart' },
  ];
  return (
    <Stack>
      <KeyFacts plain items={facts} />
      <Card>
        <Stack>
          <LearningContent value={readText(row.instructions, locale)}>
            <ContentSection title={t('criteria')}>
              <Text>{readText(row.criteria, locale)}</Text>
            </ContentSection>
          </LearningContent>
        </Stack>
      </Card>
      {ctx.role === 'teacher' ? (
        <Row justify="end">
          <IconButton
            icon="edit"
            label={t('edit')}
            onClick={() => ctx.go('assignment-edit', row.id, row.courseId)}
          />
          <PublicationActions
            published={row.published}
            onChange={(published) => {
              void ctx.run(() => ctx.data.assignment.save({ ...row, published }));
            }}
          />
          <Button tone="quiet" onClick={() => ctx.go('review', '', row.courseId)}>
            {t('reviewWorks')}
          </Button>
          {row.quizId && (
            <Button
              tone="secondary"
              leadingIcon="practice"
              onClick={() => ctx.go('practice-run', row.quizId, row.courseId)}
            >
              {t('quiz')}
            </Button>
          )}
        </Row>
      ) : (
        <Card>
          <SubmissionEditor
            key={row.id}
            initial={work}
            celebrate={celebrate}
            assignmentId={row.id}
            studentId={ctx.identity.userId}
            cacheScope={ctx.identity.cacheScope}
            onSave={async (item) => {
              const saved = await ctx.run(
                () =>
                  ctx.data.submission.save({
                    ...item,
                    disclosure: {
                      ...submissionPassport(ctx, row.id, row.policy),
                      at: new Date().toISOString(),
                    },
                  }),
                item.status === 'submitted' ? '' : t('saved'),
              );
              if (saved && item.status === 'submitted') setCelebrate(true);
              return saved;
            }}
          >
            <SubmissionPassport
              value={
                work?.status === 'submitted' || work?.status === 'accepted'
                  ? work.disclosure
                  : submissionPassport(ctx, row.id, row.policy)
              }
            />
          </SubmissionEditor>
        </Card>
      )}
      {ctx.role === 'student' && row.quizId && (
        <Button tone="secondary" onClick={() => ctx.go('practice-run', row.quizId, row.courseId)}>
          {t('quiz')}
        </Button>
      )}
    </Stack>
  );
};
export { ReviewQueue } from './review-queue';
export { ReviewView } from './review-view';
