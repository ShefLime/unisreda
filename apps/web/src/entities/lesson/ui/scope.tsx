import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { ILesson } from '../data/types';
export type TLessonScopeModel = ICollectionModel<ILesson>;
export const LessonScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TLessonScopeModel) => ReactNode;
}) => children(useCollection('lesson', repository, cacheScope));
