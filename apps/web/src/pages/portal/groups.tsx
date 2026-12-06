import { CollectionPanel } from '@/shared/ui';
import { ParticipantLearning } from './participant-learning';
import { useState } from 'react';
import { averageLearningScores, getMasteryStatus } from '@/entities/learning';
import { filterParticipants, ParticipantProfile } from '@/entities/participant';
import type { IParticipantFilters } from '@/entities/participant';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Dialog, EmptyState } from '@/shared/ui';
import { GroupFilters } from './group-filters';
import { GroupMembers } from './group-members';
import { learningMetrics } from './learning-metrics';
import type { IPortalContext } from './types';
const defaults: IParticipantFilters = {
  region: 'all',
  language: 'all',
  activity: 'all',
  progress: 'all',
  organization: 'all',
  stream: 'all',
};
export const GroupOverview = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [filters, setFilters] = useState(defaults);
  const [selected, setSelected] = useState('');
  const groups = ctx.data.group.rows.filter(
    (row) => !ctx.courseId || row.courseIds.includes(ctx.courseId),
  );
  const participants = ctx.data.participant.rows.filter((row) =>
    groups.some((group) => group.studentIds.includes(row.id)),
  );
  const progress = Object.fromEntries(
    participants.map((row) => {
      const courses = ctx.data.course.rows.filter(
        (course) =>
          (!ctx.courseId || course.id === ctx.courseId) &&
          groups.some(
            (group) => group.studentIds.includes(row.id) && group.courseIds.includes(course.id),
          ),
      );
      return [
        row.id,
        averageLearningScores(
          courses.map((course) => learningMetrics(ctx, course.id, undefined, row.id).total),
        ),
      ];
    }),
  );
  const rows = filterParticipants(
    participants,
    filters,
    Object.fromEntries(
      Object.entries(progress).map(([id, value]) => [id, getMasteryStatus(value)]),
    ),
  );
  const student = participants.find((row) => row.id === selected);
  const regions = [
    ...new Map(participants.map((row) => [row.region.en, row.region])).entries(),
  ].map(([value, title]) => ({ value, label: readText(title, locale) }));
  const streams = [
    ...new Map(
      participants.flatMap((row) => (row.stream ? [[row.stream.id, row.stream] as const] : [])),
    ).values(),
  ].map((stream) => ({ value: stream.id, label: readText(stream.title, locale) }));
  return (
    <CollectionPanel
      label={t('groups')}
      header={
        <GroupFilters
          courseFilter={ctx.filter}
          value={filters}
          onChange={setFilters}
          regions={regions}
          streams={streams}
          languages={[...new Set(participants.map((row) => row.language))]}
        />
      }
    >
      {rows.length > 0 && <GroupMembers rows={rows} progress={progress} onOpen={setSelected} />}
      {!rows.length && (
        <EmptyState
          title={t('empty')}
          description={t('emptyHint')}
          actionLabel={t('resetFilters')}
          onAction={() => setFilters(defaults)}
        />
      )}
      <Dialog
        opened={Boolean(student)}
        title={t('studentInformation')}
        size="wide"
        closeLabel={t('close')}
        onClose={() => setSelected('')}
      >
        {student && (
          <ParticipantProfile row={student} progress={progress[student.id]}>
            <ParticipantLearning ctx={ctx} studentId={student.id} />
          </ParticipantProfile>
        )}
      </Dialog>
    </CollectionPanel>
  );
};
