import type { ILesson } from '../data/types';
export const nextLesson = (rows: ILesson[], now: number): ILesson | undefined =>
  rows
    .filter(
      (row) =>
        row.published && Number.isFinite(Date.parse(row.date)) && Date.parse(row.date) >= now,
    )
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[0];
