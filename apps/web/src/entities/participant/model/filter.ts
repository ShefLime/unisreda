import type { IParticipant } from '../data/types';
export interface IParticipantFilters {
  region: string;
  language: string;
  activity: string;
  progress: string;
  organization: string;
  stream: string;
}
export const filterParticipants = (
  rows: IParticipant[],
  filters: IParticipantFilters,
  progress: Record<string, string>,
): IParticipant[] =>
  rows.filter((row) => {
    const matches = filters.progress === 'all' || filters.progress === progress[row.id];
    return (
      (filters.region === 'all' || row.region.en === filters.region) &&
      (filters.language === 'all' || row.language === filters.language) &&
      (filters.activity === 'all' || row.active === (filters.activity === 'active')) &&
      matches &&
      (filters.organization === 'all' || row.organization?.kind === filters.organization) &&
      (filters.stream === 'all' || row.stream?.id === filters.stream)
    );
  });
