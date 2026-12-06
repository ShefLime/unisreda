import type { IKeyFact } from '@/shared/ui';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, Card, ContentSection, KeyFacts, Milestone, Row, Stack, Text } from '@/shared/ui';
import type { IPractice } from '../data/types';
import type { IPracticeResult } from '../model/use-practice-runner';
export const PracticeResult = ({
  row,
  points,
  total,
  explanation,
  responses,
  celebrate,
  preview,
}: {
  row: IPractice;
  points: number;
  total: number;
  explanation: string;
  responses: IPracticeResult['responses'];
  celebrate: boolean;
  preview: boolean;
}) => {
  const { t, locale } = useLocale();
  const quiz = row.kind === 'quiz' || row.kind === 'exam';
  const wrong = responses.filter((item) => item.correct === false).length;
  const facts: IKeyFact[] = [
    {
      label: t('result'),
      value: `${points}/${Math.max(total, 1)}`,
      icon: 'chart',
      tone: 'positive',
    },
    ...(quiz
      ? [
          ...(wrong > 0
            ? [{ label: t('needsReview'), value: wrong, tone: 'warning' as const }]
            : []),
          ...(responses.length < total
            ? [{ label: t('unanswered'), value: total - responses.length }]
            : []),
        ]
      : []),
  ];
  return (
    <Stack>
      <Milestone
        title={t(preview ? 'previewResult' : 'practiceSaved')}
        description={t(
          preview
            ? 'previewResultHint'
            : points === total
              ? 'perfectPracticeHint'
              : 'practiceCompleteHint',
        )}
        celebrate={celebrate}
      >
        <KeyFacts items={facts} />
      </Milestone>
      {row.reveal === 'after' && (
        <ContentSection title={t('explanation')}>
          {quiz ? (
            row.questions.map((question) => {
              const response = responses.find((item) => item.questionId === question.id);
              const selected = response ? question.options[Number(response.answer)] : undefined;
              const correct = question.options[question.correct];
              return (
                <Card key={question.id}>
                  <Stack compact>
                    <Row justify="between">
                      <Text strong>{readText(question.prompt, locale)}</Text>
                      <Badge tone={response?.correct ? 'positive' : 'warning'}>
                        {t(!response ? 'unanswered' : response.correct ? 'correct' : 'needsReview')}
                      </Badge>
                    </Row>
                    {selected && (
                      <Text>
                        {t('yourAnswer')}: {readText(selected, locale)}
                      </Text>
                    )}
                    {!response?.correct && correct && (
                      <Text strong>
                        {t('correctAnswer')}: {readText(correct, locale)}
                      </Text>
                    )}
                    <Text>{readText(question.explanation, locale)}</Text>
                  </Stack>
                </Card>
              );
            })
          ) : (
            <Card>
              <Text size="lg">{explanation}</Text>
            </Card>
          )}
        </ContentSection>
      )}
    </Stack>
  );
};
