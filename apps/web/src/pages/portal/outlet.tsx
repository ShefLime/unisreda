import { useLocale } from '@/shared/project';
import { EmptyState } from '@/shared/ui';
import { AssignmentCatalog, CourseCatalog, PracticeCatalog } from './catalogs';
import { AssignmentForm, AssignmentView, ReviewQueue, ReviewView } from './assignments';
import { CourseWorkspace } from './course';
import { StudentHome, TeacherHome } from './dashboard';
import { GroupOverview } from './groups';
import { LessonCatalog, LessonView } from './lessons';
import { MaterialCatalog, MaterialView, TranslationQueue } from './materials';
import { PracticeForm, PracticeView } from './practices';
import { ProgressOverview, TeacherAnalytics } from './progress';
import { RoomCatalog, RoomView } from './rooms';
import { PassportView, TutorView } from './tutor';
import type { IPortalContext } from './types';
export const PortalOutlet = ({ ctx, section }: { ctx: IPortalContext; section: string }) => {
  const { t } = useLocale();
  const empty = <EmptyState title={t('empty')} description={t('emptyHint')} />;
  if (
    ctx.role !== 'teacher' &&
    [
      'assignment-edit',
      'practice-edit',
      'review',
      'review-work',
      'groups',
      'analytics',
      'knowledge',
      'translations',
      'policies',
    ].includes(section)
  )
    return empty;
  if (ctx.role !== 'student' && ['passport', 'tutor'].includes(section)) return empty;
  switch (section) {
    case 'home':
      return ctx.role === 'teacher' ? <TeacherHome ctx={ctx} /> : <StudentHome ctx={ctx} />;
    case 'courses':
      return <CourseCatalog ctx={ctx} />;
    case 'course':
      return (
        <CourseWorkspace
          key={ctx.courseId}
          ctx={ctx}
          groups={<GroupOverview ctx={ctx} />}
          rooms={<RoomCatalog ctx={ctx} />}
          analytics={<TeacherAnalytics ctx={ctx} />}
        />
      );
    case 'lessons':
      return <LessonCatalog ctx={ctx} />;
    case 'lesson':
      return <LessonView ctx={ctx} />;
    case 'knowledge':
    case 'materials':
      return <MaterialCatalog ctx={ctx} />;
    case 'material':
      return <MaterialView key={ctx.itemId} ctx={ctx} />;
    case 'assignments':
      return <AssignmentCatalog ctx={ctx} />;
    case 'assignment':
      return <AssignmentView key={ctx.itemId} ctx={ctx} />;
    case 'assignment-edit':
      return <AssignmentForm key={ctx.itemId} ctx={ctx} />;
    case 'review':
      return <ReviewQueue ctx={ctx} />;
    case 'review-work':
      return <ReviewView key={ctx.itemId} ctx={ctx} />;
    case 'practice':
      return <PracticeCatalog key={ctx.itemId} ctx={ctx} />;
    case 'practice-edit':
      return <PracticeForm key={ctx.itemId} ctx={ctx} />;
    case 'practice-run':
      return <PracticeView key={ctx.itemId} ctx={ctx} />;
    case 'rooms':
      return <RoomCatalog ctx={ctx} />;
    case 'room':
      return <RoomView key={ctx.itemId} ctx={ctx} />;
    case 'groups':
      return <GroupOverview ctx={ctx} />;
    case 'progress':
      return <ProgressOverview ctx={ctx} />;
    case 'tutor':
      return <TutorView ctx={ctx} />;
    case 'passport':
      return <PassportView ctx={ctx} />;
    case 'analytics':
      return <TeacherAnalytics ctx={ctx} />;
    case 'translations':
      return <TranslationQueue ctx={ctx} />;
    default:
      return empty;
  }
};
