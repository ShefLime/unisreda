import { useLocale } from '@/shared/project';
import { ContentSection, Text, Stack } from '@/shared/ui';
import type { ISubmissionDisclosure } from '../data/disclosure';
export const SubmissionPassport = ({ value }: { value: ISubmissionDisclosure | undefined }) => {
  const { t, label } = useLocale();
  return (
    <ContentSection title={t('passport')} icon="sparkles" accent>
      <Stack>
        {value ? (
          <>
            <Text>
              {t('policy')}: {label(value.policy)}
            </Text>
            <Text>
              {t('hintsUsed')}: {value.hints} · {t('sourcesUsed')}: {value.sources} ·{' '}
              {t('stepsChecked')}: {value.steps}
            </Text>
            <Text>
              {t('blockedRequests')}: {value.blocked} · {t('violations')}: {value.violations}
            </Text>
            {value.references.map((ref) => (
              <Text key={`${ref.id}/${ref.version}`} size="sm">
                {ref.title} · {t('version')} {ref.version}
              </Text>
            ))}
          </>
        ) : (
          <Text tone="muted">{t('passportNotAttached')}</Text>
        )}
        <Text size="sm" tone="muted">
          {t('passportDisclosureHint')}
        </Text>
      </Stack>
    </ContentSection>
  );
};
