import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { IPractice } from '../data/types';
export type TPracticeScopeModel = ICollectionModel<IPractice>;
export const PracticeScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TPracticeScopeModel) => ReactNode;
}) => children(useCollection('practice', repository, cacheScope));
