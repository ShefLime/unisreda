import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { IGoal } from '../data/types';
export type TGoalScopeModel = ICollectionModel<IGoal>;
export const GoalScope = ({
  children,
  cacheScope,
  enabled = true,
}: {
  cacheScope: string;
  enabled?: boolean;
  children: (model: TGoalScopeModel) => ReactNode;
}) => children(useCollection('goal', repository, cacheScope, enabled));
