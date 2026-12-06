export type TWorkspaceRole = 'student' | 'teacher';
export interface IWorkspaceIdentity {
  userId: string;
  tenantId: string;
  cacheScope: string;
}
const workspaces = { student: 'student-demo', teacher: 'teacher-demo' };
export const workspaceIdentity = (role: TWorkspaceRole): IWorkspaceIdentity => {
  const tenantId = 'demo-campus';
  const userId = workspaces[role];
  return { tenantId, userId, cacheScope: `${tenantId}/${userId}` };
};
