import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Heading, Stack, Text } from '@/shared/ui';
import { TopicResults } from './topic-results';
import type { IPortalContext } from './types';
export const ParticipantLearning = ({
  ctx,
  studentId,
}: {
  ctx: IPortalContext;
  studentId: string;
}) => {
  const { t, locale } = useLocale();
  const courses = ctx.data.course.rows.filter(
    (course) =>
      course.published &&
      (!ctx.courseId || course.id === ctx.courseId) &&
      ctx.data.group.rows.some(
        (group) => group.courseIds.includes(course.id) && group.studentIds.includes(studentId),
      ),
  );
  return (
    <Stack>
      {courses.map((course) => (
        <section key={course.id}>
          <Stack>
            <Heading level={2} size="sm">
              {readText(course.title, locale)}
            </Heading>
            <TopicResults ctx={ctx} courseId={course.id} studentId={studentId} />
          </Stack>
        </section>
      ))}
      {!courses.length && <Text tone="muted">{t('insufficientData')}</Text>}
    </Stack>
  );
};
