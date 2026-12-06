import { isRecord } from '@/shared/lib/data';
import { formatDate } from '@/shared/lib/date';
import { useLocale } from '@/shared/project';
import { Badge, Card, Disclosure, Stack, Text } from '@/shared/ui';
const readEntry = (value: string) => {
  try {
    const entry: unknown = JSON.parse(value);
    if (
      isRecord(entry) &&
      typeof entry.at === 'string' &&
      typeof entry.status === 'string' &&
      typeof entry.answer === 'string' &&
      typeof entry.feedback === 'string' &&
      typeof entry.grade === 'number'
    )
      return entry;
  } catch {
    /* Earlier plain text entries remain readable. */
  }
  return undefined;
};
export const SubmissionHistory = ({ entries }: { entries: string[] }) => {
  const { t, label, locale } = useLocale();
  return (
    <Disclosure title={t('history')}>
      {entries.map((raw, index) => {
        const entry = readEntry(raw);
        return (
          <Card key={index}>
            <Stack>
              {entry ? (
                <>
                  <Badge>{label(String(entry.status))}</Badge>
                  <Text size="sm" tone="muted">
                    {formatDate(String(entry.at), locale)}
                  </Text>
                  <Text>{String(entry.feedback)}</Text>
                  {entry.status === 'accepted' && (
                    <Text>
                      {t('grade')}: {String(entry.grade)}
                    </Text>
                  )}
                  <Disclosure title={t('studentWork')}>
                    <Text>{String(entry.answer)}</Text>
                  </Disclosure>
                </>
              ) : (
                <Text>{raw}</Text>
              )}
            </Stack>
          </Card>
        );
      })}
    </Disclosure>
  );
};
