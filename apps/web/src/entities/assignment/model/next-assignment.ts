import type { IAssignment } from '../data/types';
interface IAssignmentStatus {
  assignmentId: string;
  studentId: string;
  status: string;
}
export const nextAssignment = (
  rows: IAssignment[],
  works: IAssignmentStatus[],
  studentId: string,
  courseId?: string,
) =>
  rows
    .filter(
      (row) =>
        row.published &&
        (!courseId || row.courseId === courseId) &&
        !works.some(
          (work) =>
            work.assignmentId === row.id &&
            work.studentId === studentId &&
            ['accepted', 'submitted'].includes(work.status),
        ),
    )
    .sort(
      (a, b) =>
        Number(
          works.some(
            (work) =>
              work.assignmentId === b.id &&
              work.studentId === studentId &&
              work.status === 'revision',
          ),
        ) -
          Number(
            works.some(
              (work) =>
                work.assignmentId === a.id &&
                work.studentId === studentId &&
                work.status === 'revision',
            ),
          ) || a.due.localeCompare(b.due),
    )[0];
