import { PublicationActions } from './publication-actions';
import { CollectionPanel } from '@/shared/ui';
import { useState } from 'react';
import { learningTopics } from './learning-metrics';
import { practiceTopicKey } from './practice-topic';
import { canAccessPractice, PracticeTile } from '@/entities/practice';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, Button, EmptyState, Grid, Row, Select, Stack, Text, Toolbar } from '@/shared/ui';
import type { IPortalContext } from './types';
const practiceKinds = ['all', 'quiz', 'cards', 'task', 'mistakes', 'oral', 'exam'];
export const PracticeCatalog = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label, locale } = useLocale();
  const [kind, setKind] = useState('all');
  const topics = ctx.data.course.rows
    .filter(
      (course) =>
        (!ctx.courseId || course.id === ctx.courseId) &&
        (ctx.role === 'teacher' || course.published),
    )
    .flatMap((course) =>
      learningTopics(ctx, course.id).map((topic) => ({
        ...topic,
        courseId: course.id,
        courseTitle: course.title,
        value: practiceTopicKey(course.id, topic.id),
      })),
    );
  const initialTopic = topics.find(
    (topic) =>
      topic.value === ctx.itemId || (ctx.courseId && ctx.itemId && topic.id === ctx.itemId),
  );
  const [topicId, setTopicId] = useState(initialTopic?.value ?? 'all');
  const selectedTopic = topics.find((topic) => topic.value === topicId);
  const rows = ctx.data.practice.rows.filter(
    (row) =>
      (!ctx.courseId || row.courseId === ctx.courseId) &&
      (!selectedTopic ||
        (row.courseId === selectedTopic.courseId &&
          (selectedTopic.id
            ? row.topicId === selectedTopic.id
            : !row.topicId ||
              !topics.some(
                (topic) => topic.courseId === row.courseId && topic.id === row.topicId,
              )))) &&
      canAccessPractice(row, ctx.role, ctx.identity.userId) &&
      (kind === 'all' || row.kind === kind),
  );
  return (
    <CollectionPanel
      label={t('practice')}
      header={
        <Toolbar
          filters={
            <>
              {ctx.filter}
              <Select
                label={t('topic')}
                value={topicId}
                onChange={setTopicId}
                options={[
                  { value: 'all', label: t('all') },
                  ...topics.map((topic) => ({
                    value: topic.value,
                    label: ctx.courseId
                      ? topic.id
                        ? readText(topic.title, locale)
                        : t('wholeCourse')
                      : `${readText(topic.courseTitle, locale)} · ${topic.id ? readText(topic.title, locale) : t('wholeCourse')}`,
                  })),
                ]}
              />
              <Select
                label={t('kind')}
                value={kind}
                onChange={setKind}
                options={practiceKinds.map((value) => ({ value, label: label(value) }))}
              />
            </>
          }
        >
          {ctx.role === 'teacher' && (
            <Button
              leadingIcon="plus"
              onClick={() => ctx.go('practice-edit', 'new', ctx.courseId || 'law')}
            >
              {t('createPractice')}
            </Button>
          )}
        </Toolbar>
      }
    >
      <Stack>
        <Grid columns={2}>
          {rows.map((row) => (
            <PracticeTile
              key={row.id}
              item={row}
              footer={
                <Text size="sm" tone="muted">
                  {row.minutes} {t('minutes')} · {t('attemptLimit')}: {row.attemptLimit}
                </Text>
              }
              onOpen={() =>
                ctx.go(
                  ctx.role === 'teacher' ? 'practice-edit' : 'practice-run',
                  row.id,
                  row.courseId,
                )
              }
              meta={
                <Row>
                  {ctx.role === 'teacher' && !row.published && <Badge>{t('draft')}</Badge>}
                  {readText(row.title, locale) !== label(row.kind) &&
                    label(row.kind) !== label(row.policy) && <Badge>{label(row.kind)}</Badge>}
                  <Badge tone={row.policy === 'exam' ? 'warning' : 'accent'}>
                    {label(row.policy)}
                  </Badge>
                </Row>
              }
              editing={ctx.role === 'teacher'}
              openLabel={t(ctx.role === 'teacher' ? 'goToEditing' : 'open')}
              actions={
                ctx.role === 'teacher' && (
                  <PublicationActions
                    published={row.published}
                    onChange={(published) => {
                      void ctx.run(() => ctx.data.practice.save({ ...row, published }));
                    }}
                  />
                )
              }
            >
              {!ctx.courseId && (
                <Text size="sm" tone="muted">
                  {readText(
                    ctx.data.course.rows.find((course) => course.id === row.courseId)?.title ?? {
                      ru: '',
                      en: '',
                    },
                    locale,
                  )}
                </Text>
              )}
            </PracticeTile>
          ))}
        </Grid>
        {!rows.length && <EmptyState title={t('empty')} description={t('emptyHint')} />}
      </Stack>
    </CollectionPanel>
  );
};
