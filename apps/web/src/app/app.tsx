import { lazy, Suspense } from 'react';

import { HomePage } from '@/pages/home';
import { DataQueryProvider } from '@/shared/lib/query';
import {
  appConfig,
  appearanceConfig,
  I18nProvider,
  useLocale,
  useAppearance,
} from '@/shared/project';
import { Skeleton, UiProvider } from '@/shared/ui';

const PortalPage = lazy(() =>
  import('@/pages/portal').then((page) => ({ default: page.PortalPage })),
);
const UiKitPage = lazy(() =>
  import('@/pages/ui-kit').then((page) => ({ default: page.UiKitPage })),
);

const AppContent = () => {
  const { t } = useLocale();
  const isUiKit = document.location.pathname.replace(/\/$/u, '') === '/ui-kit';
  const isPortal = document.location.pathname.replace(/\/$/u, '') === '/portal';
  if (isPortal)
    return (
      <Suspense fallback={<Skeleton label={t('loadingLabel')} />}>
        <PortalPage />
      </Suspense>
    );
  return isUiKit ? (
    <Suspense fallback={<Skeleton label={t('loadingLabel')} />}>
      <UiKitPage />
    </Suspense>
  ) : (
    <HomePage />
  );
};

export const App = () => {
  const { theme } = useAppearance();
  return (
    <I18nProvider>
      <UiProvider config={appearanceConfig(theme)} colorScheme={theme}>
        <DataQueryProvider namespace={appConfig.queryNamespace}>
          <AppContent />
        </DataQueryProvider>
      </UiProvider>
    </I18nProvider>
  );
};
