import { useQueryClient } from '@tanstack/react-query';

import { useQueryNamespace } from './namespace';
import type { IDataCache, IDataCacheScope } from './types';

export const useDataCache = (): IDataCache => {
  const client = useQueryClient();
  const namespace = useQueryNamespace();
  const invalidate = async (scope: IDataCacheScope): Promise<void> => {
    const queryKey = [namespace, scope.cacheScope, scope.domain];
    if (scope.operation !== undefined) queryKey.push(scope.operation);
    await client.invalidateQueries({ queryKey });
  };
  const clear = async (): Promise<void> => {
    await client.cancelQueries();
    client.clear();
  };

  return { invalidate, clear };
};
