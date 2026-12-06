import type { IApiAdapters, IDataScope, TDataSource } from './types';

let defaultDataSource: TDataSource = 'mock';
const overrides = new Map<string, TDataSource>();
const listeners = new Set<() => void>();

export const configureDataSource = (source: TDataSource): void => {
  defaultDataSource = source;
  listeners.forEach((listener) => listener());
};

const operationKey = ({ domain, operation }: IDataScope): string =>
  JSON.stringify([domain, operation]);

export const getDataSource = (scope: IDataScope): TDataSource =>
  overrides.get(operationKey(scope)) ?? overrides.get(scope.domain) ?? defaultDataSource;

export const setDataSource = (
  scope: { domain: string; operation?: string },
  source: TDataSource | undefined,
): void => {
  const key =
    scope.operation === undefined
      ? scope.domain
      : operationKey({ domain: scope.domain, operation: scope.operation });

  if (source === undefined) overrides.delete(key);
  else overrides.set(key, source);
  listeners.forEach((listener) => listener());
};

export const subscribeToDataSource = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const selectApi = <TApi>(source: TDataSource, adapters: IApiAdapters<TApi>): TApi => {
  const api = adapters[source];
  if (api === undefined) throw new Error('API adapter is not configured');
  return api;
};
