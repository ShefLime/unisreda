import { useSyncExternalStore } from 'react';

import { getDataSource, subscribeToDataSource } from './source';
import type { IDataScope, TDataSource } from './types';

export const useDataSource = (scope: IDataScope): TDataSource =>
  useSyncExternalStore(
    subscribeToDataSource,
    () => getDataSource(scope),
    () => getDataSource(scope),
  );
