import type { ICollectionModel } from '@/shared/lib/query';
import { useCollection } from '@/shared/lib/query';
import type { ReactNode } from 'react';
import { repository } from '../data/repository';
import type { IAssignment } from '../data/types';
export type TAssignmentScopeModel = ICollectionModel<IAssignment>;
export const AssignmentScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TAssignmentScopeModel) => ReactNode;
}) => children(useCollection('assignment', repository, cacheScope));
