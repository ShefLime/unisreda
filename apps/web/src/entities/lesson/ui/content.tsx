import { readText } from '@/shared/lib/data';
import { SubjectArtwork, useLocale } from '@/shared/project';
import { Card, ContentSection, Heading, Stack, Text } from '@/shared/ui';
import type { ILesson } from '../data/types';
export const LessonContent = ({ row }: { row: ILesson }) => {
  const { t, locale } = useLocale();
  const sections = [
    { key: 'plan', text: row.plan },
    { key: 'cases', text: row.cases },
    { key: 'discussionQuestions', text: row.questions },
    { key: 'practiceSuggestion', text: row.practiceSuggestion },
  ] as const;
  return (
    <Card>
      <Stack>
        <SubjectArtwork
          courseId={row.courseId}
          title={readText(row.title, locale)}
          image={row.coverImage}
        />
        <Heading level={2} size="sm">
          {t('goals')}
        </Heading>
        <Text>{readText(row.goals, locale)}</Text>
        {sections
          .filter((section) => section.text && readText(section.text, locale).trim())
          .map((section) => (
            <ContentSection key={section.key} title={t(section.key)}>
              <Text>{section.text ? readText(section.text, locale) : ''}</Text>
            </ContentSection>
          ))}
      </Stack>
    </Card>
  );
};
