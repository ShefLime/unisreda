import type { ReactNode } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { repository } from '../data/repository';
import type { ISubmission } from '../data/types';
export type TSubmissionScopeModel = ICollectionModel<ISubmission>;
export const SubmissionScope = ({
  children,
  cacheScope,
}: {
  cacheScope: string;
  children: (model: TSubmissionScopeModel) => ReactNode;
}) => children(useCollection('submission', repository, cacheScope));
