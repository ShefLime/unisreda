import { configureDataSource } from '@/shared/lib/data';

export const initializeDataSource = (): void => {
  const configuredSource: unknown = import.meta.env.VITE_DATA_SOURCE ?? 'mock';
  if (configuredSource !== 'mock' && configuredSource !== 'api') {
    throw new Error('VITE_DATA_SOURCE must be mock or api');
  }
  configureDataSource(configuredSource);
};
