import { RoomTile } from '@/entities/room';
import { LessonArtwork, nextLesson } from '@/entities/lesson';
import { getLearningWeek } from '@/entities/learning';
import { formatDate, useNow } from '@/shared/lib/date';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { IconButton, ContentSection, Grid, ResourceCard, Stack, Text } from '@/shared/ui';
import { ResumeCard } from './resume-card';
import { CourseSummaryCard } from './course-status';
import { learningSnapshot } from './learning-metrics';
import { TutorWeek } from './tutor-week';
import type { IPortalContext } from './types';
export const StudentHome = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const now = useNow();
  const lesson = nextLesson(ctx.data.lesson.rows, now);
  const week = getLearningWeek(learningSnapshot(ctx), ctx.identity.userId, now);
  const goals = ctx.data.goal.rows.filter((row) => row.studentId === ctx.identity.userId);
  const practice = ctx.data.practice.rows.find(
    (row) =>
      row.published &&
      !ctx.data.attempt.rows.some(
        (attempt) => attempt.practiceId === row.id && attempt.studentId === ctx.identity.userId,
      ),
  );
  return (
    <Stack>
      <Grid columns={2}>
        <ResumeCard ctx={ctx} />
        {lesson && (
          <ResourceCard
            onOpen={() => ctx.go('lesson', lesson.id, lesson.courseId)}
            title={readText(lesson.title, locale)}
            visual={
              <LessonArtwork title={readText(lesson.title, locale)} image={lesson.coverImage} />
            }
            kind={
              <Text size="sm" tone="muted">
                {t('nextLesson')}
              </Text>
            }
            footer={
              <Text size="sm" tone="muted">
                {formatDate(lesson.date, locale)}
              </Text>
            }
            actions={
              <IconButton
                icon="arrow"
                label={`${t('openLesson')}: ${readText(lesson.title, locale)}`}
                tooltip={t('openLesson')}
                onClick={() => ctx.go('lesson', lesson.id, lesson.courseId)}
              />
            }
          />
        )}
        {practice && (
          <ResourceCard
            onOpen={() => ctx.go('practice-run', practice.id, practice.courseId)}
            title={readText(practice.title, locale)}
            visual={<LessonArtwork title={readText(practice.title, locale)} />}
            kind={
              <Text size="sm" tone="muted">
                {t('recommendations')}
              </Text>
            }
            footer={
              <Text size="sm" tone="muted">
                {practice.minutes} {t('minutes')}
              </Text>
            }
            actions={
              <IconButton
                icon="play"
                label={`${t('startTraining')}: ${readText(practice.title, locale)}`}
                tooltip={t('startTraining')}
                onClick={() => ctx.go('practice-run', practice.id, practice.courseId)}
              />
            }
          />
        )}
      </Grid>
      <TutorWeek
        week={week}
        completedGoals={goals.filter((row) => row.done).length}
        totalGoals={goals.length}
      />
      <ContentSection title={t('courses')}>
        <Grid columns={3}>
          {ctx.data.course.rows
            .filter((row) => row.published)
            .map((row) => (
              <CourseSummaryCard key={row.id} ctx={ctx} course={row} />
            ))}
        </Grid>
      </ContentSection>
      <ContentSection title={t('activeRooms')}>
        <Grid columns={3}>
          {ctx.data.room.rows.map((row) => (
            <RoomTile
              key={row.id}
              item={row}
              currentUserId={ctx.identity.userId}
              onOpen={() => ctx.go('room', row.id, row.courseId)}
            />
          ))}
        </Grid>
      </ContentSection>
    </Stack>
  );
};
