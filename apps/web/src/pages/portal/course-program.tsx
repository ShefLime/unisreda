import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Link, Icon, Disclosure, Stack, Text } from '@/shared/ui';
import { routePath } from './route';
import type { IPortalContext } from './types';
export const CourseProgram = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const course = ctx.data.course.rows.find((row) => row.id === ctx.courseId);
  const modules =
    course?.program ??
    course?.modules.map((title, index) => ({ id: String(index), title, topics: [] })) ??
    [];
  return (
    <Stack>
      {modules.map((module, index) => (
        <Disclosure key={module.id} title={`${index + 1}. ${readText(module.title, locale)}`}>
          {module.topics.length ? (
            module.topics.map((topic) => {
              const lessons = ctx.data.lesson.rows.filter(
                (row) =>
                  (row.topicId === topic.id || topic.lessonIds.includes(row.id)) &&
                  (ctx.role === 'teacher' || row.published),
              );
              const title = readText(topic.title, locale);
              const duplicate =
                lessons.length === 1 && lessons[0] && readText(lessons[0].title, locale) === title;
              return (
                <Stack key={topic.id}>
                  {!duplicate && <Text strong>{title}</Text>}
                  {lessons.length ? (
                    lessons.map((lesson) => (
                      <Link
                        key={lesson.id}
                        variant="row"
                        selectable
                        href={`/portal#${routePath(ctx.role, 'lesson', lesson.courseId, lesson.id)}`}
                      >
                        <span>{readText(lesson.title, locale)}</span>
                        <Icon name="chevron" />
                      </Link>
                    ))
                  ) : (
                    <Text size="sm" tone="muted">
                      {t('empty')}
                    </Text>
                  )}
                </Stack>
              );
            })
          ) : (
            <Text size="sm" tone="muted">
              {t('noPublishedLessons')}
            </Text>
          )}
        </Disclosure>
      ))}
    </Stack>
  );
};
