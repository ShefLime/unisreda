import { CourseOverview } from './course-overview';

import { courseSections } from './course-navigation';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { PolicySelect, PolicySummary } from '@/entities/assistant';

import { useLocale } from '@/shared/project';
import { Button, Card, FormActions, Stack } from '@/shared/ui';
import { AssignmentCatalog, PracticeCatalog, ProgressOverview } from './catalogs';
import { MaterialCatalog } from './materials';
import { LessonCatalog } from './lessons';
import type { IPortalContext } from './types';
export { CourseOverview } from './course-overview';
export const CoursePolicy = ({ ctx }: { ctx: IPortalContext }) => {
  const { t } = useLocale();
  const row = ctx.data.course.rows.find((row) => row.id === ctx.courseId);
  const [policy, setPolicy] = useState(row?.policy ?? 'study');
  if (!row || ctx.role !== 'teacher') return null;
  return (
    <Card>
      <Stack>
        <PolicySelect value={policy} onChange={setPolicy} />
        <PolicySummary value={policy} />
        <FormActions>
          <Button
            onClick={() => {
              void ctx.run(() => ctx.data.course.save({ ...row, policy }));
            }}
          >
            {t('save')}
          </Button>
        </FormActions>
      </Stack>
    </Card>
  );
};
export const CourseWorkspace = ({
  ctx,
  groups,
  rooms,
  analytics,
}: {
  ctx: IPortalContext;
  groups: ReactNode;
  rooms: ReactNode;
  analytics: ReactNode;
}) => {
  const tabs = courseSections(ctx.role);
  const tab = tabs.includes(ctx.itemId) ? ctx.itemId : 'overview';
  const content =
    tab === 'overview' ? (
      <CourseOverview ctx={ctx} />
    ) : tab === 'materials' ? (
      <MaterialCatalog ctx={ctx} />
    ) : tab === 'lessons' ? (
      <LessonCatalog ctx={ctx} />
    ) : tab === 'practice' ? (
      <PracticeCatalog ctx={ctx} />
    ) : tab === 'assignments' ? (
      <AssignmentCatalog ctx={ctx} />
    ) : tab === 'groups' ? (
      groups
    ) : tab === 'rooms' ? (
      rooms
    ) : tab === 'analytics' ? (
      analytics
    ) : tab === 'policies' ? (
      <CoursePolicy ctx={ctx} />
    ) : (
      <ProgressOverview ctx={ctx} />
    );
  return content;
};
