import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { initializeDataSource, initializeI18n } from '@/shared/project';

import { App } from './app';

const bootstrap = async () => {
  initializeDataSource();
  await initializeI18n();
  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error('Application root is missing');

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
};

void bootstrap();
