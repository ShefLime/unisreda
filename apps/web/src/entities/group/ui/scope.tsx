import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { IGroup } from '../data/types';
export type TGroupScopeModel = ICollectionModel<IGroup>;
export const GroupScope = ({
  children,
  cacheScope,
  enabled = true,
}: {
  cacheScope: string;
  enabled?: boolean;
  children: (model: TGroupScopeModel) => ReactNode;
}) => children(useCollection('group', repository, cacheScope, enabled));
