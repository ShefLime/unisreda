import { useState } from 'react';

import { useLocale } from '@/shared/project';
import { Badge, Button, EmptyState, Notice, Progress, Skeleton, Tabs, Text } from '@/shared/ui';

import { KitSection } from './section';
import s from './styles.module.css';

export const StatusExamples = () => {
  const { t } = useLocale();
  const statuses = [
    { key: 'statusDraft', tone: 'neutral' },
    { key: 'statusActive', tone: 'accent' },
    { key: 'statusComplete', tone: 'positive' },
    { key: 'statusReview', tone: 'warning' },
    { key: 'statusError', tone: 'danger' },
  ] as const;
  return (
    <KitSection number={4} title={t('kitStatuses')} description={t('kitStatusesHint')}>
      <div className={s.badgeExamples}>
        {statuses.map((status) => (
          <Badge key={status.key} tone={status.tone} dot>
            {t(status.key)}
          </Badge>
        ))}
      </div>
      <div className={s.stack}>
        <div className={s.progressLabel}>
          <Text size="sm">{t('progressLabel')}</Text>
          <Text size="sm" strong>
            {68}%
          </Text>
        </div>
        <Progress value={68} label={t('progressLabel')} />
      </div>
    </KitSection>
  );
};

export const FeedbackExamples = () => {
  const { t } = useLocale();
  return (
    <KitSection number={5} title={t('kitFeedback')} description={t('kitFeedbackHint')}>
      <div className={s.stack}>
        <Notice title={t('noticeTitle')} tone="positive">
          {t('noticeBody')}
        </Notice>
        <Notice title={t('warningTitle')} tone="warning">
          {t('warningBody')}
        </Notice>
      </div>
    </KitSection>
  );
};

export const ContentStates = () => {
  const { t } = useLocale();
  const [state, setState] = useState('empty');
  const retry = () => setState('empty');
  const states = [
    {
      value: 'loading',
      label: t('stateLoading'),
      content: (
        <div className={s.stack}>
          <Skeleton label={t('loadingLabel')} />
        </div>
      ),
    },
    {
      value: 'empty',
      label: t('stateEmpty'),
      content: <EmptyState title={t('emptyTitle')} description={t('emptyDescription')} />,
    },
    {
      value: 'error',
      label: t('stateError'),
      content: (
        <div className={s.stack}>
          <Notice title={t('errorTitle')} tone="danger">
            {t('errorDescription')}
          </Notice>
          <Button tone="secondary" onClick={retry}>
            {t('retry')}
          </Button>
        </div>
      ),
    },
  ];
  return (
    <KitSection number={6} title={t('kitStates')}>
      <Tabs value={state} onChange={setState} items={states} label={t('stateNavigation')} />
    </KitSection>
  );
};
