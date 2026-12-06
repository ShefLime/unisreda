import { isRecord } from './validation';
export interface ISeedRevision {
  version: string;
  originalIds?: readonly string[];
  fields?: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;
  versions?: Readonly<Record<string, readonly string[]>>;
  previous: Readonly<Record<string, string | readonly string[]>>;
}
const ordered = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(ordered);
  if (isRecord(value))
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, ordered(value[key])]),
    );
  return value;
};
const fingerprint = async (value: unknown): Promise<string> => {
  const data = new TextEncoder().encode(JSON.stringify(ordered(value)));
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
};
const valueAt = (value: unknown, key: string): unknown =>
  isRecord(value) ? value[key] : undefined;
const upgradeFields = async <T extends { id: string }>(
  row: T,
  next: T,
  fields: Readonly<Record<string, readonly string[]>> | undefined,
): Promise<T> => {
  if (!fields || !isRecord(row) || !isRecord(next)) return row;
  const entries = await Promise.all(
    Object.entries(fields).map(async ([key, candidates]) =>
      candidates.includes(await fingerprint(valueAt(row, key)))
        ? ([key, structuredClone(valueAt(next, key))] as const)
        : undefined,
    ),
  );
  return { ...row, ...Object.fromEntries(entries.filter((entry) => entry !== undefined)) };
};
export const upgradeSeed = async <T extends { id: string }>(
  rows: T[],
  initial: readonly T[],
  revision: ISeedRevision,
  storedVersion: string | null,
): Promise<T[]> => {
  const defaults = new Map(initial.map((row) => [row.id, row]));
  const updated = await Promise.all(
    rows.map(async (row) => {
      const next = defaults.get(row.id);
      const expected = revision.previous[row.id];
      if (!next || !expected) return row;
      const candidates = typeof expected === 'string' ? [expected] : expected;
      return candidates.includes(await fingerprint(row))
        ? structuredClone(next)
        : upgradeFields(row, next, revision.fields?.[row.id]);
    }),
  );
  const present = new Set(rows.map((row) => row.id));
  const knownDefaults = new Set(
    revision.versions?.[storedVersion ?? ''] ??
      revision.originalIds ??
      Object.keys(revision.previous),
  );
  return [
    ...updated,
    ...structuredClone(initial.filter((row) => !present.has(row.id) && !knownDefaults.has(row.id))),
  ];
};
