import { LearningScope } from '@/entities/learning';
import type { TLearningScopeModel } from '@/entities/learning';
import { useLocationHash } from '@/shared/lib/navigation';
import { readRoute } from './route';
import { workspaceIdentity } from '@/shared/project';
import type { TRole } from './types';
import { CourseScope } from '@/entities/course';
import type { TCourseScopeModel } from '@/entities/course';
import { MaterialScope } from '@/entities/material';
import type { TMaterialScopeModel } from '@/entities/material';
import { LessonScope } from '@/entities/lesson';
import type { TLessonScopeModel } from '@/entities/lesson';
import { AssignmentScope } from '@/entities/assignment';
import type { TAssignmentScopeModel } from '@/entities/assignment';
import { SubmissionScope } from '@/entities/submission';
import type { TSubmissionScopeModel } from '@/entities/submission';
import { PracticeScope } from '@/entities/practice';
import type { TPracticeScopeModel } from '@/entities/practice';
import { AttemptScope } from '@/entities/attempt';
import type { TAttemptScopeModel } from '@/entities/attempt';
import { RoomScope } from '@/entities/room';
import type { TRoomScopeModel } from '@/entities/room';
import { GroupScope } from '@/entities/group';
import type { TGroupScopeModel } from '@/entities/group';
import { ParticipantScope } from '@/entities/participant';
import type { TParticipantScopeModel } from '@/entities/participant';
import { AssistantScope } from '@/entities/assistant';
import type { TAssistantScopeModel } from '@/entities/assistant';
import { GoalScope } from '@/entities/goal';
import type { TGoalScopeModel } from '@/entities/goal';
import type { ReactNode } from 'react';

export interface IPortalData {
  learning: TLearningScopeModel;
  course: TCourseScopeModel;
  material: TMaterialScopeModel;
  lesson: TLessonScopeModel;
  assignment: TAssignmentScopeModel;
  submission: TSubmissionScopeModel;
  practice: TPracticeScopeModel;
  attempt: TAttemptScopeModel;
  room: TRoomScopeModel;
  group: TGroupScopeModel;
  participant: TParticipantScopeModel;
  assistant: TAssistantScopeModel;
  goal: TGoalScopeModel;
}
export const PortalData = ({
  children,
  role,
}: {
  role: TRole;
  children: (data: IPortalData) => ReactNode;
}) => {
  const { cacheScope } = workspaceIdentity(role);
  const route = readRoute(useLocationHash());
  const section = route.section === 'course' ? route.itemId : route.section;
  const groups =
    role === 'teacher' &&
    ['home', 'groups', 'analytics', 'room', 'rooms', 'review', 'review-work'].includes(section);
  const rooms = ['home', 'room', 'rooms', 'analytics'].includes(section);
  const privateHelp = role === 'student' && (Boolean(route.courseId) || section === 'passport');
  return (
    <LearningScope cacheScope={cacheScope} enabled={role === 'student'}>
      {(learning) => (
        <CourseScope cacheScope={cacheScope}>
          {(course) => (
            <MaterialScope cacheScope={cacheScope}>
              {(material) => (
                <LessonScope cacheScope={cacheScope}>
                  {(lesson) => (
                    <AssignmentScope cacheScope={cacheScope}>
                      {(assignment) => (
                        <SubmissionScope cacheScope={cacheScope}>
                          {(submission) => (
                            <PracticeScope cacheScope={cacheScope}>
                              {(practice) => (
                                <AttemptScope cacheScope={cacheScope}>
                                  {(attempt) => (
                                    <RoomScope cacheScope={cacheScope} enabled={rooms}>
                                      {(room) => (
                                        <GroupScope cacheScope={cacheScope} enabled={groups}>
                                          {(group) => (
                                            <ParticipantScope
                                              cacheScope={cacheScope}
                                              enabled={groups || rooms}
                                            >
                                              {(participant) => (
                                                <AssistantScope
                                                  cacheScope={cacheScope}
                                                  enabled={privateHelp}
                                                >
                                                  {(assistant) => (
                                                    <GoalScope
                                                      cacheScope={cacheScope}
                                                      enabled={
                                                        role === 'student' &&
                                                        ['home', 'tutor'].includes(section)
                                                      }
                                                    >
                                                      {(goal) =>
                                                        children({
                                                          learning,
                                                          course,
                                                          material,
                                                          lesson,
                                                          assignment,
                                                          submission,
                                                          practice,
                                                          attempt,
                                                          room,
                                                          group,
                                                          participant,
                                                          assistant,
                                                          goal,
                                                        })
                                                      }
                                                    </GoalScope>
                                                  )}
                                                </AssistantScope>
                                              )}
                                            </ParticipantScope>
                                          )}
                                        </GroupScope>
                                      )}
                                    </RoomScope>
                                  )}
                                </AttemptScope>
                              )}
                            </PracticeScope>
                          )}
                        </SubmissionScope>
                      )}
                    </AssignmentScope>
                  )}
                </LessonScope>
              )}
            </MaterialScope>
          )}
        </CourseScope>
      )}
    </LearningScope>
  );
};
