import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { ILearningActivity } from '../data/activity';
export type TLearningScopeModel = ICollectionModel<ILearningActivity>;
export const LearningScope = ({
  cacheScope,
  enabled,
  children,
}: {
  cacheScope: string;
  enabled: boolean;
  children: (model: TLearningScopeModel) => ReactNode;
}) => children(useCollection('learning-activity', repository, cacheScope, enabled));
