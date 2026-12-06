import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import type { PropsWithChildren } from 'react';

import { QueryNamespaceContext } from './namespace';

export const DataQueryProvider = ({
  children,
  namespace,
}: PropsWithChildren<{ namespace: string }>) => {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 60_000, gcTime: 300_000, retry: false },
          mutations: { retry: false },
        },
      }),
  );

  return (
    <QueryNamespaceContext.Provider value={namespace}>
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    </QueryNamespaceContext.Provider>
  );
};
