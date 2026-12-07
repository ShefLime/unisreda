import { LanguageMarker, useLocale } from '@/shared/project';
import { Badge, IconButton, Progress, ResourceCard, Row, Text } from '@/shared/ui';
import { CourseCover } from './cover';
import type { TCoursePreview } from '../data/preview';
export const CourseCard = ({ course, onOpen }: { course: TCoursePreview; onOpen: () => void }) => {
  const { t } = useLocale();
  return (
    <ResourceCard
      title={t(course.titleKey)}
      description={t(course.subtitleKey)}
      visual={<CourseCover id={course.id} title={t(course.titleKey)} />}
      meta={<LanguageMarker code={course.language} />}
      footer={
        <Row>
          <Badge tone={course.progress === 100 ? 'positive' : 'accent'}>
            {t(course.progress === 100 ? 'statusComplete' : 'statusActive')}
          </Badge>
          <Text size="sm">
            {t('progressLabel')}: {course.progress}%
          </Text>
        </Row>
      }
      actions={<IconButton icon="chevron" label={t('courseOpen')} onClick={onOpen} />}
    >
      <Text size="sm" tone="muted">
        {t(course.teacherKey)}
      </Text>

      <Progress value={course.progress} label={t('progressLabel')} />
    </ResourceCard>
  );
};
