import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { IMaterial } from '../data/types';
export type TMaterialScopeModel = ICollectionModel<IMaterial>;
export const MaterialScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TMaterialScopeModel) => ReactNode;
}) => children(useCollection('material', repository, cacheScope));
