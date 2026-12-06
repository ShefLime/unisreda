import type { PropsWithChildren } from 'react';
import { I18nextProvider } from 'react-i18next';

import { instance } from './instance';

export const I18nProvider = ({ children }: PropsWithChildren) => (
  <I18nextProvider i18n={instance}>{children}</I18nextProvider>
);
