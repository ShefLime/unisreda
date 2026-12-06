import { SubmissionHistory } from './history';
import type { ReactNode } from 'react';
import { downloadFile } from '@/shared/lib/files';
import { useAnswerEditor } from '../model/use-answer-editor';
import type { IAnswerEditorOptions } from '../model/use-answer-editor';
import { useLocale } from '@/shared/project';
import {
  Badge,
  AnswerGuard,
  Milestone,
  Button,
  FileInput,
  Notice,
  Stack,
  Text,
  Textarea,
  FormActions,
} from '@/shared/ui';
export const SubmissionEditor = ({
  initial,
  assignmentId,
  studentId,
  cacheScope,
  children,
  celebrate = false,
  onSave,
}: {
  children?: ReactNode;
  celebrate?: boolean;
} & IAnswerEditorOptions) => {
  const { t, label } = useLocale();
  const editor = useAnswerEditor({ initial, assignmentId, studentId, cacheScope, onSave });
  const {
    value: { answer, assessment, file },
    locked,
    busy,
    error,
    save,
    load,
  } = editor;
  return (
    <Stack>
      {initial?.status === 'submitted' && (
        <Milestone
          title={t('submissionCelebration')}
          description={t('submissionNextStep')}
          celebrate={celebrate}
        />
      )}
      {initial && initial.status !== 'submitted' && (
        <Badge tone={initial.status === 'accepted' ? 'positive' : 'neutral'}>
          {label(initial.status)}
        </Badge>
      )}
      {initial?.feedback && (
        <Notice
          title={t(initial.status === 'submitted' ? 'previousFeedback' : 'teacherFeedback')}
          tone={
            initial.status === 'revision'
              ? 'warning'
              : initial.status === 'accepted'
                ? 'positive'
                : 'accent'
          }
        >
          {initial.feedback}
          {initial.status === 'accepted' && (
            <Text>
              {t('grade')}: {initial.grade}
            </Text>
          )}
        </Notice>
      )}
      <AnswerGuard active={!locked} message={t('answerClipboardRestricted')}>
        <Textarea
          label={t('yourAnswer')}
          value={answer}
          onChange={(answer) => editor.change({ answer })}
          disabled={locked || busy}
          description={!locked ? t('answerOrFileHint') : undefined}
          error={editor.submitted && !answer.trim() && !file.data ? t('answerRequired') : undefined}
        />
      </AnswerGuard>
      {!locked && (
        <>
          <FileInput
            label={t('upload')}
            browseLabel={t('chooseFile')}
            emptyLabel={t('noFileSelected')}
            fileName={file.name}
            disabled={busy}
            onChange={(value) => {
              void load(value);
            }}
          />
          <Text size="sm" tone="muted">
            {t('submissionFileHint')}
          </Text>
        </>
      )}
      {file.data && (
        <Button tone="quiet" onClick={() => downloadFile(file.data, file.name)}>
          {t('download')}: {file.name}
        </Button>
      )}
      <Textarea
        label={t('selfAssessment')}
        value={assessment}
        onChange={(assessment) => editor.change({ assessment })}
        disabled={locked || busy}
        required={!locked}
        error={editor.submitted && !assessment.trim() ? t('assessmentRequired') : undefined}
      />
      {editor.dirty && (
        <Text size="sm" tone={editor.persisted ? 'muted' : 'default'}>
          {t(
            editor.persisted
              ? editor.restored
                ? 'answerRestored'
                : 'answerSavedLocally'
              : 'answerStorageFailed',
          )}
        </Text>
      )}
      {children}
      {error && (
        <Notice title={t('operationFailed')} tone="danger">
          {error}
        </Notice>
      )}
      {!locked && (
        <Text size="sm" tone="muted">
          {t('submissionConsequence')}
        </Text>
      )}
      {!locked && (
        <FormActions>
          <Button
            tone="secondary"
            disabled={busy}
            onClick={() => {
              void save(false);
            }}
          >
            {t('saveDraft')}
          </Button>
          <Button
            loading={busy}
            onClick={() => {
              void save(true);
            }}
          >
            {t('submitWork')}
          </Button>
        </FormActions>
      )}
      {Boolean(initial?.history.length) && <SubmissionHistory entries={initial?.history ?? []} />}
    </Stack>
  );
};
