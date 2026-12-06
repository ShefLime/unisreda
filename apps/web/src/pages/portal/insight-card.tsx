import { useState } from 'react';
import type { ILearningInsight } from '@/entities/learning';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Badge, Button, Dialog, IconButton, KeyFacts, ResourceCard, Row, Text } from '@/shared/ui';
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
  return (
    <>
      <ResourceCard
        title={title}
        kind={
          courseName !== title ? (
            <Text size="sm" tone="muted">
              {courseName}
            </Text>
          ) : undefined
        }
        meta={
          <Row>
            <Badge
              icon="users"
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
        footer={
          <Row>
            <Button
              size="sm"
              tone="quiet"
              leadingIcon="plus"
              ariaLabel={t('createExtraPractice15')}
              loading={busy}
              onClick={onReinforce}
            >
              {t('prepareReinforcement')}
            </Button>
            <Text size="sm" tone="muted">
              15 {t('minutes')}
            </Text>
          </Row>
        }
        actions={<IconButton icon="chevron" label={t('details')} onClick={() => setOpened(true)} />}
      >
        <Text>{label(`insight-${insight.reason}`)}</Text>
        {insight.observedStudents > 0 && (
          <KeyFacts
            compact
            items={[
              {
                label: t('theory'),
                value: insight.theory === undefined ? '—' : `${insight.theory}%`,
              },
              {
                label: t('application'),
                value: insight.application === undefined ? '—' : `${insight.application}%`,
              },
              {
                label: t('problems'),
                value: insight.problems === undefined ? '—' : `${insight.problems}%`,
              },
            ]}
          />
        )}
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
