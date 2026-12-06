import { createContext, useContext } from 'react';

export const QueryNamespaceContext = createContext<string | null>(null);

export const useQueryNamespace = (): string => {
  const namespace = useContext(QueryNamespaceContext);
  if (namespace === null) throw new Error('DataQueryProvider is required');
  return namespace;
};
