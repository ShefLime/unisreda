import type { ReactNode } from 'react';
import { selectApi, useDataSource } from '@/shared/lib/data';
import { localPracticeGeneration } from '../model/generate';
import type { IPracticeGenerationApi } from '../data/generation-types';
export const PracticeGenerator = ({
  api,
  children,
}: {
  api?: IPracticeGenerationApi;
  children: (generator: IPracticeGenerationApi) => ReactNode;
}) => {
  const quizSource = useDataSource({ domain: 'practice', operation: 'generate-quiz' });
  const packageSource = useDataSource({ domain: 'practice', operation: 'generate-package' });
  const adapters = { mock: localPracticeGeneration, ...(api ? { api } : {}) };
  return children({
    quiz: (request) => selectApi(quizSource, adapters).quiz(request),
    package: (request) => selectApi(packageSource, adapters).package(request),
  });
};
