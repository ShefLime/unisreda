import { PublicationActions } from './publication-actions';
import { CollectionPanel } from '@/shared/ui';
import { TopicPicker } from './topic-picker';
import { formatDate } from '@/shared/lib/date';
import { useState } from 'react';
import { LessonContent, LessonEditor, LessonTile } from '@/entities/lesson';
import type { ILesson } from '@/entities/lesson';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import {
  Badge,
  IconButton,
  Toolbar,
  Button,
  Dialog,
  EmptyState,
  Grid,
  Heading,
  Link,
  Stack,
  Text,
} from '@/shared/ui';
import type { IPortalContext } from './types';
export const LessonCatalog = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [editor, setEditor] = useState<ILesson>();
  const [opened, setOpened] = useState(false);
  const [topicId, setTopicId] = useState('');
  const rows = ctx.data.lesson.rows.filter(
    (row) =>
      (!ctx.courseId || row.courseId === ctx.courseId) && (ctx.role === 'teacher' || row.published),
  );
  return (
    <CollectionPanel
      label={t('lessons')}
      header={
        <Toolbar filters={ctx.filter}>
          {ctx.role === 'teacher' && (
            <Button
              leadingIcon="plus"
              onClick={() => {
                setEditor(undefined);
                setTopicId('');
                setOpened(true);
              }}
            >
              {t('newLesson')}
            </Button>
          )}
        </Toolbar>
      }
    >
      <Stack>
        <Grid columns={2}>
          {rows.map((row) => (
            <LessonTile
              key={row.id}
              item={row}
              onOpen={() => ctx.go('lesson', row.id, row.courseId)}
              meta={<Badge>{t(row.published ? 'published' : 'draft')}</Badge>}
              actions={
                ctx.role === 'teacher' && (
                  <>
                    <IconButton
                      icon="edit"
                      label={t('edit')}
                      onClick={() => {
                        setEditor(row);
                        setTopicId(row.topicId ?? '');
                        setOpened(true);
                      }}
                    />
                    <PublicationActions
                      published={row.published}
                      onChange={(published) => {
                        void ctx.run(() => ctx.data.lesson.save({ ...row, published }));
                      }}
                    />
                  </>
                )
              }
            >
              <Text size="sm" tone="muted">
                {formatDate(row.date, locale)} · {row.duration} {t('minutes')}
              </Text>
            </LessonTile>
          ))}
        </Grid>
        <Dialog
          opened={opened}
          title={t(editor ? 'edit' : 'newLesson')}
          closeLabel={t('close')}
          onClose={() => setOpened(false)}
        >
          {opened && (
            <Stack>
              <TopicPicker
                course={ctx.data.course.rows.find(
                  (row) => row.id === (editor?.courseId ?? (ctx.courseId || 'law')),
                )}
                value={topicId}
                onChange={setTopicId}
              />
              <LessonEditor
                key={editor?.id ?? 'new'}
                initial={editor}
                courseId={editor?.courseId ?? (ctx.courseId || 'law')}
                materials={ctx.data.material.rows
                  .filter(
                    (row) =>
                      row.courseId === (editor?.courseId ?? (ctx.courseId || 'law')) &&
                      row.published,
                  )
                  .map((row) => ({ id: row.id, title: readText(row.title, locale) }))}
                practices={ctx.data.practice.rows
                  .filter(
                    (row) =>
                      row.courseId === (editor?.courseId ?? (ctx.courseId || 'law')) &&
                      row.visibility !== 'personal',
                  )
                  .map((row) => ({ id: row.id, title: readText(row.title, locale) }))}
                onSave={(row) => ctx.run(() => ctx.data.lesson.save({ ...row, topicId }))}
                onCancel={() => setOpened(false)}
              />
            </Stack>
          )}
        </Dialog>
      </Stack>
    </CollectionPanel>
  );
};
export const LessonView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const row = ctx.data.lesson.rows.find(
    (row) => row.id === ctx.itemId && (ctx.role === 'teacher' || row.published),
  );
  if (!row) return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const sources = ctx.data.material.rows.filter(
    (item) =>
      row.materialIds.includes(item.id) &&
      (ctx.role === 'teacher' || (item.published && item.studentAllowed !== false)),
  );
  return (
    <Stack>
      <Text tone="muted">
        {formatDate(row.date, locale)} · {row.duration} {t('minutes')}
      </Text>
      <LessonContent row={row} />
      <Heading level={3}>{t('materials')}</Heading>
      {sources.map((item) => (
        <Button
          key={item.id}
          tone="secondary"
          onClick={() => ctx.go('material', item.id, item.courseId)}
        >
          {readText(item.title, locale)}
        </Button>
      ))}
      {row.practiceId && (
        <Button onClick={() => ctx.go('practice-run', row.practiceId, row.courseId)}>
          {t('startTraining')}
        </Button>
      )}
      {/^https:\/\//u.test(row.meetingUrl) ? (
        <Link href={row.meetingUrl}>{t('joinMeeting')}</Link>
      ) : (
        <Text size="sm" tone="muted">
          {t('meetingUnavailable')}
        </Text>
      )}
    </Stack>
  );
};
