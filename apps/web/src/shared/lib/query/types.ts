import type { IDataScope, TDataSource } from '../data';

export interface IDataQueryContext {
  signal: AbortSignal;
  source: TDataSource;
}

export interface IDataQueryOptions<TData, TUi = TData> extends IDataScope {
  cacheScope: string;
  parameters?: readonly unknown[];
  query: (context: IDataQueryContext) => Promise<TData>;
  select?: (data: TData) => TUi;
  enabled?: boolean;
  staleTime?: number;
}

export interface IDataQueryState<TData> {
  data: TData | undefined;
  error: Error | null;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  refetch: () => Promise<void>;
}

export interface IDataCacheScope {
  cacheScope: string;
  domain: string;
  operation?: string;
}

export interface IDataCache {
  invalidate: (scope: IDataCacheScope) => Promise<void>;
  clear: () => Promise<void>;
}
