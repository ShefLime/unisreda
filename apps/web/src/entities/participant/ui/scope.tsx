import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { IParticipant } from '../data/types';
export type TParticipantScopeModel = ICollectionModel<IParticipant>;
export const ParticipantScope = ({
  children,
  cacheScope,
  enabled = true,
}: {
  cacheScope: string;
  enabled?: boolean;
  children: (model: TParticipantScopeModel) => ReactNode;
}) => children(useCollection('participant', repository, cacheScope, enabled));
