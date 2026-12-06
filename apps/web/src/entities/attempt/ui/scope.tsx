import type { ICollectionModel } from '@/shared/lib/query';
import { useCollection } from '@/shared/lib/query';
import type { ReactNode } from 'react';
import { repository } from '../data/repository';
import type { IAttempt } from '../data/types';
export type TAttemptScopeModel = ICollectionModel<IAttempt>;
export const AttemptScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TAttemptScopeModel) => ReactNode;
}) => children(useCollection('attempt', repository, cacheScope));
