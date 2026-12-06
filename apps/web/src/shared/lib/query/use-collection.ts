import { useState } from 'react';
import { selectApi, useDataSource } from '../data';
import type { ICollection } from '../data';
import { useDataQuery } from './use-data-query';
import { useDataCache } from './use-data-cache';

export interface ICollectionModel<T extends { id: string }> {
  rows: T[];
  pending: boolean;
  busy: boolean;
  error: Error | null;
  loadError: Error | null;
  save: (row: T) => Promise<void>;
  remove: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
  reset: () => Promise<void>;
}
export const useCollection = <T extends { id: string }>(
  domain: string,
  mock: ICollection<T>,
  cacheScope: string,
  enabled = true,
): ICollectionModel<T> => {
  const scope = { domain, operation: 'list', cacheScope };
  const source = useDataSource(scope);
  const cache = useDataCache();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const query = useDataQuery({
    ...scope,
    enabled,
    query: ({ source, signal }) => selectApi(source, { mock }).list(signal),
  });
  const change = async (action: (api: ICollection<T>) => Promise<void>): Promise<void> => {
    if (!enabled) throw new Error('Collection is unavailable');
    setBusy(true);
    setError(null);
    try {
      await action(selectApi(source, { mock }));
      await cache.invalidate(scope);
    } catch (reason) {
      setError(reason instanceof Error ? reason : new Error('Operation failed'));
      throw reason;
    } finally {
      setBusy(false);
    }
  };
  return {
    rows: enabled ? (query.data ?? []) : [],
    pending: enabled && query.isLoading,
    busy,
    error: enabled ? (error ?? query.error) : null,
    loadError: enabled ? query.error : null,
    save: (row) => change((api) => api.save(row)),
    remove: (id) => change((api) => api.remove(id)),
    reset: () => change((api) => api.reset()),
    refresh: () => {
      if (!enabled) return Promise.resolve();
      setError(null);
      return query.refetch();
    },
  };
};
