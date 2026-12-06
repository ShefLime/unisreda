import type { ReactNode } from 'react';
import { selectApi, useDataSource } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import type { ILessonDraftApi } from '../data/generation';
import { lessonDraftAdapter } from '../model/generate';
export const LessonGenerator = ({
  api,
  children,
}: {
  api?: ILessonDraftApi;
  children: (generator: ILessonDraftApi) => ReactNode;
}) => {
  const { t } = useLocale();
  const source = useDataSource({ domain: 'lesson', operation: 'generate-draft' });
  const mock = lessonDraftAdapter({
    goal: t('lessonGoalDraft'),
    explore: t('lessonExplore'),
    discuss: t('lessonDiscuss'),
    apply: t('lessonApply'),
    reflect: t('lessonReflect'),
    question: t('lessonQuestion'),
    compare: t('lessonCompare'),
  });
  return children({
    prepare: (request) => selectApi(source, { mock, ...(api ? { api } : {}) }).prepare(request),
  });
};
