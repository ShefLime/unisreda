import type { ReactNode } from 'react';
import s from './styles.module.css';
import { readText } from '@/shared/lib/data';
import { LanguageMarker, useLocale } from '@/shared/project';
import { DescriptionList, Progress, Stack, PersonIdentity, Text } from '@/shared/ui';
import type { IParticipant } from '../data/types';
export const ParticipantProfile = ({
  row,
  progress,
  children,
}: {
  children?: ReactNode;
  row: IParticipant;
  progress: number | undefined;
}) => {
  const { t, locale } = useLocale();
  return (
    <div className={children ? s.profile : undefined}>
      <Stack>
        <PersonIdentity name={readText(row.name, locale)} />
        <DescriptionList
          grid
          items={[
            { label: t('region'), value: readText(row.region, locale) },
            { label: t('language'), value: <LanguageMarker code={row.language} /> },
            {
              label: t('organization'),
              value: row.organization
                ? readText(row.organization.title, locale)
                : t('notSpecified'),
            },
            {
              label: t('stream'),
              value: row.stream ? readText(row.stream.title, locale) : t('notSpecified'),
            },
            {
              label: t('averageResult'),
              value: progress === undefined ? t('insufficientData') : `${progress}%`,
            },
          ]}
        />
        {progress !== undefined && <Progress value={progress} label={t('averageResult')} />}
        <Text size="sm" tone="muted">
          {t('averageResultHint')}
        </Text>
      </Stack>
      {children}
    </div>
  );
};
