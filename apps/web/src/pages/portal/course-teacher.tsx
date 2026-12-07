import { useState } from 'react';
import type { ICourse } from '@/entities/course';
import { readText } from '@/shared/lib/data';
import { LanguageMarker, useLocale } from '@/shared/project';
import {
  ContentSection,
  DescriptionList,
  Dialog,
  Link,
  PersonIdentity,
  Stack,
  TextAction,
} from '@/shared/ui';
import { routePath } from './route';
import type { IPortalContext } from './types';

export const CourseTeacher = ({
  ctx,
  course,
  compact = false,
}: {
  ctx: IPortalContext;
  course: ICourse;
  compact?: boolean;
}) => {
  const { t, locale } = useLocale();
  const [opened, setOpened] = useState(false);
  const name = readText(course.teacher, locale);
  const courses = ctx.data.course.rows.filter(
    (row) => readText(row.teacher, locale) === name && (ctx.role === 'teacher' || row.published),
  );
  const languages = [
    ...new Set(courses.flatMap((row) => row.language.split(/[\s/,·]+/u)).filter(Boolean)),
  ].join('/');
  return (
    <>
      {compact ? (
        <TextAction onClick={() => setOpened(true)}>{name}</TextAction>
      ) : (
        <PersonIdentity
          prominent
          name={name}
          detail={t('teacher')}
          onOpen={() => setOpened(true)}
        />
      )}
      <Dialog opened={opened} title={name} closeLabel={t('close')} onClose={() => setOpened(false)}>
        <Stack>
          <DescriptionList
            items={[{ label: t('language'), value: <LanguageMarker code={languages} /> }]}
          />
          <ContentSection title={t('courses')}>
            {courses.map((row) => (
              <Link
                key={row.id}
                variant="emphasis"
                href={`/portal#${routePath(ctx.role, 'course', row.id, 'overview')}`}
              >
                {readText(row.title, locale)}
              </Link>
            ))}
          </ContentSection>
        </Stack>
      </Dialog>
    </>
  );
};
