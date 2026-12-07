import { reviewContext, reviewRows } from './review-context';
import { routePath } from './route';
import { formatDate } from '@/shared/lib/date';
import { assignmentTitle } from '@/entities/assignment';
import { readText } from '@/shared/lib/data';
import { courseIcon, useLocale } from '@/shared/project';
import {
  Badge,
  IconButton,
  CollectionPanel,
  EmptyState,
  Grid,
  ResourceCard,
  ResourceContext,
  Select,
  Stack,
  SceneIllustration,
  Text,
  TextInput,
  Toolbar,
} from '@/shared/ui';
import type { IPortalContext } from './types';
const reviewStatuses = ['submitted', 'revision', 'accepted', 'all'];
export const ReviewQueue = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label, locale } = useLocale();
  const state = reviewContext.useValue();
  const filter = state.scope === ctx.identity.cacheScope ? state.filter : 'submitted';
  const search = state.scope === ctx.identity.cacheScope ? state.search : '';
  const setFilter = (filter: string) =>
    reviewContext.set({
      scope: ctx.identity.cacheScope,
      filter,
      courseId: ctx.courseId,
      search,
      order: [],
    });
  const setSearch = (search: string) =>
    reviewContext.set({
      scope: ctx.identity.cacheScope,
      filter,
      courseId: ctx.courseId,
      search,
      order: [],
    });
  const rows = reviewRows(ctx, filter, ctx.courseId, search, locale);
  const emptyQueue = filter === 'submitted' && !search.trim();
  const allWorks = reviewRows(ctx, 'all', ctx.courseId, '', locale);
  const hasWorks = allWorks.length > 0;
  const hasReviewedWorks = allWorks.some(
    (row) => row.status === 'accepted' || row.status === 'revision',
  );
  const nextFilter = emptyQueue ? 'all' : 'submitted';
  return (
    <CollectionPanel
      label={t('review')}
      header={
        <Toolbar
          filters={
            <>
              {ctx.filter}
              <Select
                label={t('status')}
                value={filter}
                onChange={setFilter}
                options={reviewStatuses.map((value) => ({ value, label: label(value) }))}
              />
              <TextInput
                label={t('search')}
                placeholder={t('reviewSearchHint')}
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
        <Grid columns={2}>
          {rows.map((row) => {
            const assignment = ctx.data.assignment.rows.find(
              (item) => item.id === row.assignmentId,
            );
            const student = ctx.data.participant.rows.find((item) => item.id === row.studentId);
            const course = ctx.data.course.rows.find((item) => item.id === assignment?.courseId);
            const openReview = () => {
              reviewContext.set({
                scope: ctx.identity.cacheScope,
                filter,
                courseId: ctx.courseId,
                search,
                order: rows.map((item) => item.id),
              });
              ctx.go('review-work', row.id, assignment?.courseId ?? 'law');
            };
            return (
              <ResourceCard
                onOpen={openReview}
                key={row.id}
                title={student ? readText(student.name, locale) : row.studentId}
                titleHref={`#${routePath(ctx.role, 'review-work', assignment?.courseId ?? 'law', row.id)}`}
                kind={
                  course && (
                    <ResourceContext icon={courseIcon(course.id)}>
                      <Text size="sm" tone="muted">
                        {readText(course.title, locale)}
                      </Text>
                    </ResourceContext>
                  )
                }
                meta={
                  <Badge
                    icon={
                      row.status === 'submitted'
                        ? 'clock'
                        : row.status === 'accepted'
                          ? 'check'
                          : 'edit'
                    }
                    tone={
                      row.status === 'accepted'
                        ? 'positive'
                        : row.status === 'revision' || row.status === 'submitted'
                          ? 'warning'
                          : 'neutral'
                    }
                  >
                    {label(row.status)}
                  </Badge>
                }
                footer={
                  <Text size="sm" tone="muted">
                    {t(row.status === 'submitted' ? 'sentAt' : 'updatedAt')}:{' '}
                    {formatDate(row.updatedAt, locale)} · {t('attempt')}: {row.attempt}
                  </Text>
                }
                actions={
                  <IconButton
                    icon="practice"
                    label={`${t('reviewAction')}: ${student ? readText(student.name, locale) : row.studentId}`}
                    tooltip={t('reviewAction')}
                    onClick={openReview}
                  />
                }
              >
                <Text strong>
                  {assignment ? assignmentTitle(assignment, locale) : row.assignmentId}
                </Text>
              </ResourceCard>
            );
          })}
        </Grid>
        {!rows.length && (
          <EmptyState
            visual={emptyQueue && <SceneIllustration scene="reviewed" tone="positive" compact />}
            title={t(emptyQueue ? (hasReviewedWorks ? 'reviewAllDone' : 'reviewNoWorks') : 'empty')}
            description={t(emptyQueue ? 'reviewEmptyHint' : 'emptyHint')}
            actionLabel={t(
              emptyQueue
                ? hasWorks
                  ? 'reviewAllWorks'
                  : 'assignments'
                : search.trim()
                  ? 'clearSearch'
                  : 'reviewPending',
            )}
            onAction={() => {
              if (emptyQueue && !hasWorks) ctx.go('assignments', '', ctx.courseId);
              else if (search.trim()) setSearch('');
              else setFilter(nextFilter);
            }}
          />
        )}
      </Stack>
    </CollectionPanel>
  );
};
