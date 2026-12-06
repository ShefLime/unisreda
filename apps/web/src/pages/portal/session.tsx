import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useDataCache } from '@/shared/lib/query';
import { useLocale } from '@/shared/project';
import { Skeleton } from '@/shared/ui';
import type { TRole } from './types';
export const PortalSession = ({ role, children }: { role: TRole; children: ReactNode }) => {
  const { t } = useLocale();
  const { clear } = useDataCache();
  const [cacheRole, setCacheRole] = useState(role);
  useEffect(() => {
    if (cacheRole === role) return;
    let active = true;
    void clear().then(() => {
      if (active) setCacheRole(role);
    });
    return () => {
      active = false;
    };
  }, [cacheRole, role, clear]);
  return cacheRole === role ? children : <Skeleton label={t('loadingLabel')} />;
};
