import { LessonGenerator } from '@/entities/lesson';
import { PracticeGenerator } from '@/entities/practice';
import { TeacherPreparation } from './teacher-preparation';
import type { IPortalContext } from './types';
export const TeacherAssistant = ({
  ctx,
  onClose,
}: {
  ctx: IPortalContext;
  onClose: () => void;
}) => (
  <LessonGenerator>
    {(lessons) => (
      <PracticeGenerator>
        {(practices) => (
          <TeacherPreparation ctx={ctx} onClose={onClose} lessons={lessons} practices={practices} />
        )}
      </PracticeGenerator>
    )}
  </LessonGenerator>
);
