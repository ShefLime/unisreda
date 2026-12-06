import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { IRoom } from '../data/types';
export type TRoomScopeModel = ICollectionModel<IRoom>;
export const RoomScope = ({
  children,
  cacheScope,
  enabled = true,
}: {
  cacheScope: string;
  enabled?: boolean;
  children: (model: TRoomScopeModel) => ReactNode;
}) => children(useCollection('room', repository, cacheScope, enabled));
