import { SubmissionReviewAssistant } from './review-assistant';
import type { ISubmissionReviewRequest } from '../data/review';
import { SubmissionPassport } from './disclosure';
import { useReviewEditor } from '../model/use-review-editor';
import type { ReactNode } from 'react';
import { downloadFile } from '@/shared/lib/files';
import { useLocale } from '@/shared/project';
import {
  Button,
  Card,
  ContentSection,
  Heading,
  Stack,
  Text,
  Textarea,
  TextInput,
  FormActions,
  SplitWorkspace,
  Notice,
} from '@/shared/ui';
import type { ISubmission } from '../data/types';
export const SubmissionReview = ({
  row,
  maximum,
  criteria,
  reviewRequest,
  onSave,
}: {
  row: ISubmission;
  maximum: number;
  criteria: ReactNode;
  reviewRequest: ISubmissionReviewRequest;
  onSave: (row: ISubmission) => Promise<boolean>;
}) => {
  const { t } = useLocale();
  const editor = useReviewEditor(row, maximum, onSave);
  const { feedback, setFeedback, grade, setGrade, busy, save } = editor;
  return (
    <Stack>
      <SplitWorkspace
        label={t('reviewWorkspace')}
        mainLabel={t('studentWork')}
        asideLabel={t('assessmentPanel')}
        main={
          <Stack>
            <Card>
              <Stack>
                <Heading level={2} size="sm">
                  {t('studentWork')}
                </Heading>
                <Text>{row.answer}</Text>
                {row.fileData && (
                  <Button tone="secondary" onClick={() => downloadFile(row.fileData, row.fileName)}>
                    {t('download')}: {row.fileName}
                  </Button>
                )}
                <ContentSection title={t('selfAssessment')} level={3}>
                  <Text>{row.selfAssessment || t('notProvided')}</Text>
                </ContentSection>
                <ContentSection title={t('instructions')} level={3}>
                  <Text>{reviewRequest.instructions}</Text>
                </ContentSection>
              </Stack>
            </Card>
            <Card>
              <SubmissionPassport value={row.disclosure} />
            </Card>
          </Stack>
        }
        aside={
          <Card>
            <Stack>
              <Heading level={2} size="sm">
                {t('review')}
              </Heading>
              <Heading level={3}>{t('criteria')}</Heading>
              {criteria}
              <SubmissionReviewAssistant request={reviewRequest} onUse={setFeedback} />
              <Textarea
                label={t('feedback')}
                value={feedback}
                disabled={busy}
                onChange={setFeedback}
                required
                error={editor.feedbackError}
              />
              <TextInput
                label={`${t('grade')} / ${maximum}`}
                type="number"
                value={grade}
                disabled={busy}
                onChange={setGrade}
                placeholder={t('gradePlaceholder')}
                description={t('gradeEntryHint')}
                error={editor.gradeError}
              />
              <Text size="sm" tone="muted">
                {t('finalGradeHint')}
              </Text>
              {editor.saveError && (
                <Notice tone="danger" title={t('operationFailed')}>
                  {t('retryReviewHint')}
                </Notice>
              )}
              <FormActions>
                <Button
                  tone="secondary"
                  disabled={busy}
                  onClick={() => {
                    void save('revision');
                  }}
                >
                  {t('returnRevision')}
                </Button>
                <Button
                  loading={busy}
                  onClick={() => {
                    void save('accepted');
                  }}
                >
                  {t('publishGrade')}
                </Button>
              </FormActions>
            </Stack>
          </Card>
        }
      />
    </Stack>
  );
};
