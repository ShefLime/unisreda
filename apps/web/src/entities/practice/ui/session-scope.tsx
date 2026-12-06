import type { ReactNode } from 'react';
import { useState } from 'react';
import { useCollection } from '@/shared/lib/query';
import type { ICollectionModel } from '@/shared/lib/query';
import { useLocale } from '@/shared/project';
import { Button, Notice, Stack, Text } from '@/shared/ui';
import { sessionRepository } from '../data/session';
import type { IPracticeSession } from '../data/session';
export const PracticeSessionScope = ({
  cacheScope,
  children,
}: {
  cacheScope: string;
  children: (model: ICollectionModel<IPracticeSession>) => ReactNode;
}) => {
  const { t } = useLocale();
  const model = useCollection('practice-session', sessionRepository, cacheScope);
  const [latest, setLatest] = useState<IPracticeSession>();
  const save = (row: IPracticeSession) => {
    setLatest(row);
    return model.save(row);
  };
  if (model.pending) return <Text>{t('stateLoading')}</Text>;
  return (
    <Stack>
      {model.error && (
        <Notice title={t('operationFailed')} tone="danger">
          <Button
            tone="secondary"
            onClick={() => {
              void (latest ? model.save(latest) : model.refresh()).catch(() => undefined);
            }}
          >
            {t('retry')}
          </Button>
        </Notice>
      )}
      {children({ ...model, save })}
    </Stack>
  );
};
