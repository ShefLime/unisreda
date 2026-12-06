import type { ICollectionModel } from '@/shared/lib/query';
import { useCollection } from '@/shared/lib/query';
import type { ReactNode } from 'react';
import { repository } from '../data/repository';
import type { IAssistantEvent } from '../data/types';
export type TAssistantScopeModel = ICollectionModel<IAssistantEvent>;
export const AssistantScope = ({
  children,
  cacheScope,
  enabled = true,
}: {
  cacheScope: string;
  enabled?: boolean;
  children: (model: TAssistantScopeModel) => ReactNode;
}) => children(useCollection('assistant', repository, cacheScope, enabled));
