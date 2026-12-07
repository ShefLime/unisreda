import { useState } from 'react';
import type { ILearningInsight } from '@/entities/learning';
import type { IKeyFact } from '@/shared/ui';
import { readText } from '@/shared/lib/data';
import { courseIcon, useLocale } from '@/shared/project';
import {
  Badge,
  Dialog,
  IconButton,
  KeyFacts,
  ResourceContext,
  ResourceCard,
  Row,
  Text,
} from '@/shared/ui';
import { InsightDetails } from './insight-details';
import type { IPortalContext } from './types';
export const InsightCard = ({
  ctx,
  insight,
  busy,
  onReinforce,
}: {
  ctx: IPortalContext;
  insight: ILearningInsight;
  busy: boolean;
  onReinforce: () => void;
}) => {
  const { t, label, locale } = useLocale();
  const [opened, setOpened] = useState(false);
  const title = readText(insight.topic.title, locale);
  const course = ctx.data.course.rows.find((row) => row.id === insight.courseId);
  const courseName = course ? readText(course.title, locale) : '';
  const toneFor = (value: number | undefined): NonNullable<IKeyFact['tone']> =>
    value === undefined ? 'neutral' : value >= 80 ? 'positive' : value >= 60 ? 'warning' : 'danger';
  const coverageTone =
    insight.observedStudents === 0
      ? 'neutral'
      : insight.observedStudents >= insight.studentCount
        ? 'positive'
        : 'warning';
  return (
    <>
      <ResourceCard
        title={title}
        kind={
          courseName !== title ? (
            <ResourceContext icon={courseIcon(insight.courseId)}>
              <Text size="sm" tone="muted">
                {courseName}
              </Text>
            </ResourceContext>
          ) : undefined
        }
        meta={
          <Row>
            <Badge
              icon="users"
              tone={coverageTone}
              hint={t('coverageHint')}
              ariaLabel={`${t('observedStudents')}: ${insight.observedStudents}/${insight.studentCount}`}
            >
              {t('observedStudents')}: {insight.observedStudents}/{insight.studentCount}
            </Badge>
            {insight.supportStudents.length > 0 && (
              <Badge tone="warning">
                {t('studentsNeedSupport')}: {insight.supportStudents.length}
              </Badge>
            )}
          </Row>
        }
        stackFooter
        actionsPlacement="spread-footer"
        footer={
          <>
            {insight.observedStudents > 0 && (
              <KeyFacts
                compact
                items={[
                  {
                    label: t('theory'),
                    tone: toneFor(insight.theory),
                    value: insight.theory === undefined ? '—' : `${insight.theory}%`,
                  },
                  {
                    label: t('application'),
                    tone: toneFor(insight.application),
                    value: insight.application === undefined ? '—' : `${insight.application}%`,
                  },
                  {
                    label: t('problems'),
                    tone: toneFor(insight.problems),
                    value: insight.problems === undefined ? '—' : `${insight.problems}%`,
                  },
                ]}
              />
            )}
          </>
        }
        actions={
          <>
            <Row>
              <IconButton
                icon="plus"
                label={t('createExtraPractice15')}
                loading={busy}
                onClick={onReinforce}
              />
              <IconButton icon="chevron" label={t('details')} onClick={() => setOpened(true)} />
            </Row>
            <Text size="sm" tone="muted">
              15 {t('minutes')}
            </Text>
          </>
        }
      >
        <Text>{label(`insight-${insight.reason}`)}</Text>
      </ResourceCard>
      <Dialog
        opened={opened}
        title={title}
        closeLabel={t('close')}
        onClose={() => setOpened(false)}
      >
        <InsightDetails ctx={ctx} insight={insight} />
      </Dialog>
    </>
  );
};
