import type { ICourse } from '@/entities/course';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Select } from '@/shared/ui';
export const TopicPicker = ({
  course,
  value,
  onChange,
}: {
  course: ICourse | undefined;
  value: string;
  onChange: (value: string) => void;
}) => {
  const { t, locale } = useLocale();
  const topics = course?.program?.flatMap((module) => module.topics) ?? [];
  return (
    <Select
      label={t('topic')}
      value={value}
      onChange={onChange}
      options={[
        { value: '', label: t('wholeCourse') },
        ...topics.map((topic) => ({ value: topic.id, label: readText(topic.title, locale) })),
      ]}
    />
  );
};
