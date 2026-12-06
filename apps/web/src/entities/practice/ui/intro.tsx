import type { IKeyFact } from '@/shared/ui';
import type { ReactNode } from 'react';
import { useLocale } from '@/shared/project';
import { Badge, Card, KeyFacts, PublicationCover, Row, Stack, Text } from '@/shared/ui';
import { practiceAttemptsLeft } from '../model/access';
import type { IPractice } from '../data/types';
export const PracticeIntro = ({
  row,
  attempts,
  action,
  context,
  meta,
}: {
  row: IPractice;
  attempts: number;
  action: ReactNode;
  context?: ReactNode;
  meta?: ReactNode;
}) => {
  const { t, label } = useLocale();
  const count =
    row.kind === 'quiz' || row.kind === 'exam'
      ? row.questions.length
      : row.kind === 'cards'
        ? row.cards.length
        : 1;
  const description =
    row.kind === 'cards'
      ? t('practiceCardsIntro')
      : row.kind === 'task'
        ? t('practiceTaskIntro')
        : row.kind === 'mistakes'
          ? t('practiceMistakesIntro')
          : row.kind === 'oral'
            ? t('practiceOralIntro')
            : row.kind === 'exam'
              ? t('practiceExamIntro')
              : t('practiceQuizIntro');
  const facts: IKeyFact[] = [
    { label: t('durationLabel'), value: `${row.minutes} ${t('minutes')}`, icon: 'clock' },
    { label: t('exercisesCount'), value: count, icon: 'practice', tone: 'neutral' },
    {
      label: t('attemptsRemaining'),
      value: `${practiceAttemptsLeft(row.attemptLimit, attempts)} / ${row.attemptLimit}`,
      tone: practiceAttemptsLeft(row.attemptLimit, attempts) === 0 ? 'warning' : 'neutral',
    },
  ];
  return (
    <Card>
      <Stack>
        <PublicationCover
          label={t('practice')}
          mark={label(row.kind)}
          motif={row.kind === 'cards' ? 'waves' : row.kind === 'task' ? 'grid' : 'orbit'}
        />
        <Row>
          {row.required && <Badge>{t('requiredPractice')}</Badge>}
          <Badge>{label(row.difficulty)}</Badge>
          {meta}
        </Row>
        <Text size="lg">{row.focus || description}</Text>
        {context}
        <KeyFacts items={facts} />
        <Row justify="end">{action}</Row>
      </Stack>
    </Card>
  );
};
