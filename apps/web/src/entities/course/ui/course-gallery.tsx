import { useState } from 'react';

import { useLocale } from '@/shared/project';
import {
  Button,
  Dialog,
  EmptyState,
  Heading,
  Progress,
  Select,
  Text,
  TextInput,
} from '@/shared/ui';

import { coursePreviews } from '../data/preview';
import { CourseCard } from './course-card';
import s from './styles.module.css';

export const CourseGallery = () => {
  const { t, locale } = useLocale();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [selectedId, setSelectedId] = useState<string>();
  const query = search.trim().toLocaleLowerCase(locale);
  const courses = coursePreviews.filter((course) => {
    const matchesQuery = `${t(course.titleKey)} ${t(course.teacherKey)}`
      .toLocaleLowerCase(locale)
      .includes(query);
    const matchesStatus =
      status === 'all' ||
      (status === 'completed' ? course.progress === 100 : course.progress < 100);
    return matchesQuery && matchesStatus;
  });
  const selected = coursePreviews.find((course) => course.id === selectedId);
  const closePreview = () => setSelectedId(undefined);
  const reset = () => {
    setSearch('');
    setStatus('all');
  };
  const statusOptions = [
    { value: 'all', label: t('courseFilterAll') },
    { value: 'active', label: t('courseFilterActive') },
    { value: 'completed', label: t('courseFilterCompleted') },
  ];

  return (
    <section className={s.workspace}>
      <header className={s.workspaceHeading}>
        <div>
          <Heading level={2}>{t('coursePageTitle')}</Heading>
          <Text tone="muted">{t('coursePageDescription')}</Text>
        </div>
      </header>
      <div className={s.filters}>
        <TextInput
          label={t('courseSearch')}
          placeholder={t('courseSearchPlaceholder')}
          icon="search"
          value={search}
          onChange={setSearch}
        />
        <Select
          label={t('courseFilter')}
          value={status}
          options={statusOptions}
          onChange={setStatus}
        />
      </div>
      <Text size="sm" tone="muted">
        {t('courseCountLabel')}: {courses.length}
      </Text>
      <div className={s.grid}>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} onOpen={() => setSelectedId(course.id)} />
        ))}
      </div>
      {courses.length === 0 && (
        <EmptyState
          title={t('courseNoResults')}
          description={t('courseNoResultsDescription')}
          actionLabel={t('resetFilters')}
          onAction={reset}
        />
      )}
      <Dialog
        opened={selected !== undefined}
        onClose={closePreview}
        title={selected ? t(selected.titleKey) : t('coursePageTitle')}
        closeLabel={t('dialogClose')}
      >
        {selected && (
          <div className={s.preview}>
            <Text tone="muted">{t('coursePreviewDescription')}</Text>
            <div>
              <Text size="sm" tone="muted">
                {t('courseTeacher')}
              </Text>
              <Text strong>{t(selected.teacherKey)}</Text>
            </div>
            <div>
              <Text size="sm" tone="muted">
                {t('courseNext')}
              </Text>
              <Text strong>{t(selected.nextKey)}</Text>
            </div>
            <Text size="sm">
              {t('progressLabel')}: {selected.progress}%
            </Text>
            <Progress value={selected.progress} label={t('progressLabel')} />
            <Button tone="secondary" onClick={closePreview}>
              {t('dialogDone')}
            </Button>
          </div>
        )}
      </Dialog>
    </section>
  );
};
