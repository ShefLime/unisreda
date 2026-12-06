import { upgradeSeed } from './seed-revision';
import type { ISeedRevision } from './seed-revision';
export interface ICollection<T extends { id: string }> {
  list: (signal?: AbortSignal) => Promise<T[]>;
  save: (row: T) => Promise<void>;
  remove: (id: string) => Promise<void>;
  reset: () => Promise<void>;
}

export const createMockCollection = <T extends { id: string }>(
  key: string,
  initial: readonly T[],
  decode: (value: unknown) => value is T,
  revision?: ISeedRevision,
): ICollection<T> => {
  let memory: T[] | undefined;
  let pending: Promise<T[]> | undefined;
  const write = (rows: T[], requirePersistence = false): void => {
    try {
      localStorage.setItem(key, JSON.stringify(rows));
    } catch {
      if (requirePersistence) throw new Error('Browser storage could not save the record');
    }
    memory = rows;
    try {
      if (revision) localStorage.setItem(`${key}.seed-revision`, revision.version);
    } catch {
      /* Seed metadata is optional after the record has been stored. */
    }
  };
  const load = async (): Promise<T[]> => {
    let saved: T[] | undefined;
    let version: string | null = null;
    try {
      const raw = localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : undefined;
      if (Array.isArray(parsed) && parsed.every(decode)) saved = parsed;
      version = localStorage.getItem(`${key}.seed-revision`);
    } catch {
      /* Browser persistence is optional for the local adapter. */
    }
    const rows =
      saved && revision && version !== revision.version
        ? await upgradeSeed(saved, initial, revision, version)
        : (saved ?? structuredClone([...initial]));
    write(rows);
    return rows;
  };
  const read = (): Promise<T[]> => {
    if (memory) return Promise.resolve(memory);
    pending ??= load().catch((reason: unknown) => {
      pending = undefined;
      throw reason;
    });
    return pending;
  };
  let mutations = Promise.resolve();
  const change = (update: (rows: T[]) => T[]): Promise<void> => {
    const current = mutations
      .catch(() => undefined)
      .then(async () => write(update(await read()), true));
    mutations = current;
    return current;
  };
  return {
    list: async (signal) => {
      signal?.throwIfAborted();
      const rows = await read();
      signal?.throwIfAborted();
      return structuredClone(rows);
    },
    save: async (row) => {
      if (!decode(row)) throw new Error('Invalid collection record');
      await change((rows) =>
        rows.some((item) => item.id === row.id)
          ? rows.map((item) => (item.id === row.id ? row : item))
          : [...rows, row],
      );
    },
    remove: (id) => change((rows) => rows.filter((row) => row.id !== id)),
    reset: () => change(() => structuredClone([...initial])),
  };
};
