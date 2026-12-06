import type { ICollectionModel } from '@/shared/lib/query';
import { useCollection } from '@/shared/lib/query';
import type { ReactNode } from 'react';
import { repository } from '../data/repository';
import type { ICourse } from '../data/types';
export type TCourseScopeModel = ICollectionModel<ICourse>;
export const CourseScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TCourseScopeModel) => ReactNode;
}) => children(useCollection('course', repository, cacheScope));
