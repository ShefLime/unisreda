import { assignmentQueue } from './assignment-queue';
import { AssignmentCard } from './assignment-card';
import { Toolbar, Button, EmptyState, Grid, Select, Stack, TextInput } from '@/shared/ui';
import { CollectionPanel } from '@/shared/ui';

import { CourseSummaryCard } from './course-status';
import { useState } from 'react';

import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import type { IPortalContext } from './types';

export const CourseCatalog = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [search, setSearch] = useState('');
  const rows = ctx.data.course.rows.filter(
    (row) =>
      (ctx.role === 'teacher' || row.published) &&
      (!ctx.courseId || row.id === ctx.courseId) &&
      `${readText(row.title, locale)} ${readText(row.teacher, locale)}`
        .toLocaleLowerCase(locale)
        .includes(search.toLocaleLowerCase(locale)),
  );
  return (
    <CollectionPanel
      label={t('courses')}
      header={
        <Toolbar
          filters={
            <>
              {ctx.filter}
              <TextInput
                label={t('search')}
                placeholder={t('courseSearchPlaceholder')}
                value={search}
                onChange={setSearch}
                icon="search"
              />
            </>
          }
        />
      }
    >
      <Stack>
        <Grid columns={3}>
          {rows.map((row) => (
            <CourseSummaryCard key={row.id} ctx={ctx} course={row} />
          ))}
        </Grid>
        {!rows.length && <EmptyState title={t('empty')} description={t('emptyHint')} />}
      </Stack>
    </CollectionPanel>
  );
};

export const AssignmentCatalog = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label } = useLocale();
  const [filter, setFilter] = useState(ctx.role === 'student' ? 'actionable' : 'all');
  const showAll = () => setFilter('all');
  const queue = assignmentQueue(ctx);
  const rows = queue.filter(
    (item) =>
      filter === 'all' || (filter === 'actionable' ? item.actionable : item.state === filter),
  );
  const states =
    ctx.role === 'student'
      ? ['actionable', 'all', 'notStarted', 'draft', 'revision', 'submitted', 'accepted']
      : ['all', 'draft', 'published'];
  return (
    <CollectionPanel
      label={t('assignments')}
      header={
        <Toolbar
          filters={
            <>
              {ctx.filter}
              <Select
                label={t('status')}
                value={filter}
                onChange={setFilter}
                options={states.map((value) => ({
                  value,
                  label: value === 'actionable' ? t('requiresAction') : label(value),
                }))}
              />
            </>
          }
        >
          {ctx.role === 'teacher' && (
            <Button
              leadingIcon="plus"
              onClick={() => ctx.go('assignment-edit', 'new', ctx.courseId || 'law')}
            >
              {t('newAssignment')}
            </Button>
          )}
        </Toolbar>
      }
    >
      <Stack>
        <Grid columns={2}>
          {rows.map((item) => (
            <AssignmentCard key={item.row.id} ctx={ctx} item={item} />
          ))}
        </Grid>
        {!rows.length && (
          <EmptyState
            title={t(filter === 'actionable' ? 'noPendingAssignments' : 'empty')}
            description={t(filter === 'actionable' ? 'noPendingAssignmentsHint' : 'emptyHint')}
            actionLabel={filter !== 'all' ? t('showAllAssignments') : ''}
            onAction={showAll}
          />
        )}
      </Stack>
    </CollectionPanel>
  );
};

export { PracticeCatalog } from './practice-catalog';
export { ProgressOverview } from './progress';
