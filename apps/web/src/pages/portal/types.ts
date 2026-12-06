import type { ReactNode } from 'react';
import type { IWorkspaceIdentity } from '@/shared/project';
import type { IPortalData } from './data';
export type TRole = 'student' | 'teacher';
export interface IPortalContext {
  filter?: ReactNode;
  data: IPortalData;
  identity: IWorkspaceIdentity;
  role: TRole;
  section: string;
  courseId: string;
  itemId: string;
  go: (section: string, itemId?: string, courseId?: string) => void;
  run: (action: () => Promise<void>, message?: string) => Promise<boolean>;
  notify: (message: string) => void;
}
