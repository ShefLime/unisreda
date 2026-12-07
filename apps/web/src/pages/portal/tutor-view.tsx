import { learningSnapshot } from './learning-metrics';
import { practiceTopicKey } from './practice-topic';
import { getWeakTopics, getLearningWeek } from '@/entities/learning';
import { TutorDiagnostic } from './tutor-diagnostic';
import { TutorWeek } from './tutor-week';
import { TutorSessions } from './tutor-sessions';
import { useState } from 'react';
import { createId, readText } from '@/shared/lib/data';
import { courseIcon, DateField, useLocale } from '@/shared/project';
import { formatDate } from '@/shared/lib/date';
import {
  Badge,
  Button,
  IconButton,
  Card,
  Checkbox,
  Dialog,
  ContentSection,
  Grid,
  Row,
  ResourceCard,
  ResourceContext,
  Select,
  Stack,
  Toolbar,
  Text,
  TextInput,
  FormActions,
} from '@/shared/ui';
import type { IPortalContext } from './types';

export const TutorView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [weekNow] = useState(() => Date.now());
  const [opened, setOpened] = useState(false);
  const [title, setTitle] = useState('');
  const [day, setDay] = useState('2026-11-30');
  const [courseId, setCourseId] = useState(ctx.courseId || 'law');
  const goals = ctx.data.goal.rows
    .filter((row) => row.studentId === ctx.identity.userId)
    .sort((a, b) => a.day.localeCompare(b.day));
  const snapshot = learningSnapshot(ctx);
  const week = getLearningWeek(snapshot, ctx.identity.userId, weekNow);
  const weak = getWeakTopics(snapshot, ctx.identity.userId);
  const save = async () => {
    if (!title.trim()) return;
    const saved = await ctx.run(() =>
      ctx.data.goal.save({
        id: createId(),
        studentId: ctx.identity.userId,
        courseId,
        title,
        day,
        done: false,
      }),
    );
    if (saved) {
      setOpened(false);
      setTitle('');
    }
  };
  return (
    <Stack>
      <Toolbar>
        <Button leadingIcon="plus" onClick={() => setOpened(true)}>
          {t('newGoal')}
        </Button>
        <TutorDiagnostic ctx={ctx} />
      </Toolbar>
      <Card>
        <ContentSection title={t('weekPlan')} icon="calendar">
          {goals.map((row) => (
            <Row key={row.id}>
              <Checkbox
                prefix={
                  <Badge icon="calendar" tone="accent">
                    {formatDate(row.day, locale, false)}
                  </Badge>
                }
                label={typeof row.title === 'string' ? row.title : readText(row.title, locale)}
                checked={row.done}
                onChange={(done) => {
                  void ctx.run(() => ctx.data.goal.save({ ...row, done }));
                }}
              />
            </Row>
          ))}
          {!goals.length && <Text tone="muted">{t('empty')}</Text>}
        </ContentSection>
      </Card>
      <ContentSection title={t('tutorTopicsTitle')} icon="practice">
        <Grid columns={2}>
          {weak.slice(0, 4).map(({ course, topic, metric }) => {
            const value = metric.total;
            return (
              <ResourceCard
                actionsPlacement="title"
                key={course.id + topic.id}
                title={readText(topic.title, locale)}
                kind={
                  <ResourceContext icon={courseIcon(course.id)}>
                    <Text size="sm" tone="muted">
                      {readText(course.title, locale)}
                    </Text>
                  </ResourceContext>
                }
                meta={
                  <Badge
                    tone={value === undefined ? 'neutral' : value >= 80 ? 'positive' : 'warning'}
                  >
                    {value === undefined ? t('unseen') : `${value}%`}
                  </Badge>
                }
                onOpen={() => ctx.go('practice', practiceTopicKey(course.id, topic.id), course.id)}
                actions={
                  <IconButton
                    icon="play"
                    label={`${t('startTraining')}: ${readText(topic.title, locale)}`}
                    tooltip={t('startTraining')}
                    onClick={() =>
                      ctx.go('practice', practiceTopicKey(course.id, topic.id), course.id)
                    }
                  />
                }
              />
            );
          })}
        </Grid>
      </ContentSection>
      <TutorSessions ctx={ctx} />
      <TutorWeek
        headingIcon="chart"
        week={week}
        completedGoals={goals.filter((row) => row.done).length}
        totalGoals={goals.length}
      />
      <Dialog
        opened={opened}
        title={t('newGoal')}
        onClose={() => setOpened(false)}
        closeLabel={t('close')}
      >
        <Stack>
          <TextInput
            label={t('goalTitle')}
            placeholder={t('goalPlaceholder')}
            value={title}
            onChange={setTitle}
          />
          <Select
            label={t('course')}
            value={courseId}
            onChange={setCourseId}
            options={ctx.data.course.rows.map((row) => ({
              value: row.id,
              label: readText(row.title, locale),
            }))}
          />
          <DateField label={t('date')} dateOnly value={day} onChange={setDay} />
          <FormActions>
            <Button
              disabled={!title.trim()}
              onClick={() => {
                void save();
              }}
            >
              {t('save')}
            </Button>
          </FormActions>
        </Stack>
      </Dialog>
    </Stack>
  );
};
