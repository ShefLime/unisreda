import type { ILearningInsight } from '@/entities/learning';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Heading, Stack, Table, Text } from '@/shared/ui';
import type { IPortalContext } from './types';
export const InsightDetails = ({
  ctx,
  insight,
}: {
  ctx: IPortalContext;
  insight: ILearningInsight;
}) => {
  const { t, locale } = useLocale();
  return (
    <Stack>
      <Table
        label={t('knowledgeMap')}
        headers={[t('progress'), t('averageScore')]}
        rows={[
          [
            t('theory'),
            insight.theory === undefined ? t('insufficientData') : `${insight.theory}%`,
          ],
          [
            t('application'),
            insight.application === undefined ? t('insufficientData') : `${insight.application}%`,
          ],
          [
            t('problems'),
            insight.problems === undefined ? t('insufficientData') : `${insight.problems}%`,
          ],
        ]}
      />
      <Text>
        {t('repeatedMistakes')}: {insight.repeated.length} · {t('recordedErrors')}: {insight.errors}
      </Text>
      {insight.repeated.map((error) => {
        const student = ctx.data.participant.rows.find((row) => row.id === error.studentId);
        const practice = ctx.data.practice.rows.find((row) => row.id === error.practiceId);
        const question = practice?.questions.find((row) => row.id === error.questionId);
        return (
          <Text key={`${error.studentId}/${error.practiceId}/${error.questionId}`} size="sm">
            {student ? readText(student.name, locale) : t('student')} ·{' '}
            {question
              ? readText(question.prompt, locale)
              : practice
                ? readText(practice.title, locale)
                : t('practice')}{' '}
            · {error.count} {t('attemptsShort')}
          </Text>
        );
      })}
      <Heading level={3}>{t('languageResults')}</Heading>
      <Table
        label={t('languageResults')}
        headers={[t('language'), t('averageScore'), t('practiceCompleted')]}
        rows={insight.languageGaps.map((row) => [row.language, `${row.accuracy}%`, row.attempts])}
      />
      <Heading level={3}>{t('streamComparison')}</Heading>
      <Table
        label={t('streamComparison')}
        headers={[t('stream'), t('members'), t('averageScore')]}
        rows={insight.streams.map((row) => {
          const stream = ctx.data.participant.rows.find(
            (student) => student.stream?.id === row.id,
          )?.stream;
          return [
            stream ? readText(stream.title, locale) : t('notSpecified'),
            row.students,
            row.accuracy === undefined ? t('insufficientData') : `${row.accuracy}%`,
          ];
        })}
      />
    </Stack>
  );
};
