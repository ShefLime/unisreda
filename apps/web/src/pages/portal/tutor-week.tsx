import type { IKeyFact, TIconName } from '@/shared/ui';
import type { getLearningWeek } from '@/entities/learning';
import { useLocale } from '@/shared/project';
import { Card, ContentSection, KeyFacts } from '@/shared/ui';

export const TutorWeek = ({
  week,
  completedGoals,
  totalGoals,
  headingIcon,
}: {
  week: ReturnType<typeof getLearningWeek>;
  completedGoals: number;
  totalGoals: number;
  headingIcon?: TIconName;
}) => {
  const { t } = useLocale();
  const facts: IKeyFact[] = [
    { label: t('weeklyTime'), value: `${week.minutes} ${t('minutes')}`, icon: 'clock' },
    { label: t('completedTasks'), value: week.tasks, icon: 'check' },
    { label: t('practiceCompleted'), value: week.practices, icon: 'practice' },
    {
      label: t('averageScore'),
      icon: 'chart',
      value: week.accuracy === undefined ? t('insufficientData') : `${week.accuracy}%`,
    },
    { label: t('microGoals'), value: `${completedGoals}/${totalGoals}`, icon: 'layers' },
  ];
  return (
    <Card>
      <ContentSection title={t('weeklySummary')} {...(headingIcon ? { icon: headingIcon } : {})}>
        <KeyFacts labelFirst items={facts} />
      </ContentSection>
    </Card>
  );
};
