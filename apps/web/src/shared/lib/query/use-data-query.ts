import { useQuery } from '@tanstack/react-query';

import { useDataSource } from '../data';

import { useQueryNamespace } from './namespace';
import type { IDataQueryOptions, IDataQueryState } from './types';

export const useDataQuery = <TData, TUi = TData>(
  options: IDataQueryOptions<TData, TUi>,
): IDataQueryState<TUi> => {
  const source = useDataSource(options);
  const namespace = useQueryNamespace();
  const result = useQuery<TData, Error, TUi>({
    queryKey: [
      namespace,
      options.cacheScope,
      options.domain,
      options.operation,
      source,
      ...(options.parameters ?? []),
    ],
    queryFn: ({ signal }) => options.query({ signal, source }),
    ...(options.select ? { select: options.select } : {}),
    ...(options.enabled !== undefined ? { enabled: options.enabled } : {}),
    ...(options.staleTime !== undefined ? { staleTime: options.staleTime } : {}),
  });

  const refetch = async (): Promise<void> => {
    await result.refetch({ throwOnError: true });
  };

  return {
    data: result.data,
    error: result.error,
    isLoading: result.isLoading,
    isFetching: result.isFetching,
    isError: result.isError,
    refetch,
  };
};
