import { TopicPicker } from './topic-picker';
import { useState } from 'react';
import { PracticeEditor, PracticeRunner } from '@/entities/practice';
import type { IPractice } from '@/entities/practice';
import { PolicySelect } from '@/entities/assistant';
import { useLocale } from '@/shared/project';
import { Card, Dialog, Notice, Stack } from '@/shared/ui';
import type { IPortalContext } from './types';
export const PracticeForm = ({ ctx }: { ctx: IPortalContext }) => {
  const { t } = useLocale();
  const initial = ctx.data.practice.rows.find((row) => row.id === ctx.itemId);
  const course = ctx.data.course.rows.find((row) => row.id === ctx.courseId);
  const [policy, setPolicy] = useState(initial?.policy ?? course?.policy ?? 'study');
  const [topicId, setTopicId] = useState(
    initial?.topicId ?? course?.program?.[0]?.topics[0]?.id ?? '',
  );
  const [preview, setPreview] = useState<IPractice>();
  if (ctx.role !== 'teacher' || initial?.visibility === 'personal') return null;
  return (
    <Stack>
      <Card>
        <Stack>
          {initial?.focus && <Notice title={t('practiceFocus')}>{initial.focus}</Notice>}
          <TopicPicker course={course} value={topicId} onChange={setTopicId} />
          <PracticeEditor
            initial={initial}
            courseId={ctx.courseId}
            policy={policy}
            policyControl={<PolicySelect value={policy} onChange={setPolicy} />}
            onSave={(row) => ctx.run(() => ctx.data.practice.save({ ...row, topicId }))}
            onCancel={() => ctx.go('practice', '', ctx.courseId)}
            preview={setPreview}
          />
        </Stack>
      </Card>
      <Dialog
        opened={Boolean(preview)}
        title={t('previewAsStudent')}
        onClose={() => setPreview(undefined)}
        closeLabel={t('close')}
      >
        {preview && (
          <PracticeRunner key={preview.id} row={preview} preview onComplete={async () => true} />
        )}
      </Dialog>
    </Stack>
  );
};
export { PracticeView } from './practice-view';
