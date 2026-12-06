import { useState } from 'react';
import { selectApi, useDataSource } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Disclosure, Notice, Row, Stack, Text } from '@/shared/ui';
import { submissionReviewAdapter } from '../model/review';
import type {
  ISubmissionReviewApi,
  ISubmissionReviewProposal,
  ISubmissionReviewRequest,
} from '../data/review';
export const SubmissionReviewAssistant = ({
  request,
  api,
  onUse,
}: {
  request: ISubmissionReviewRequest;
  api?: ISubmissionReviewApi;
  onUse: (comment: string) => void;
}) => {
  const { t } = useLocale();
  const source = useDataSource({ domain: 'submission', operation: 'prepare-review' });
  const [proposal, setProposal] = useState<ISubmissionReviewProposal>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const prepare = async () => {
    setBusy(true);
    setError(false);
    try {
      const mock = submissionReviewAdapter({
        check: t('reviewCriterionQuestion'),
        found: t('reviewExcerpt'),
        missing: t('reviewNoExcerpt'),
        comment: t('reviewDraftLead'),
      });
      setProposal(await selectApi(source, { mock, ...(api ? { api } : {}) }).prepare(request));
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Stack>
      <Button
        tone="quiet"
        leadingIcon="sparkles"
        loading={busy}
        onClick={() => {
          void prepare();
        }}
      >
        {t('aiReview')}
      </Button>
      {error && (
        <Notice title={t('operationFailed')} tone="danger">
          {t('retry')}
        </Notice>
      )}
      {proposal && (
        <Notice title={t('assessmentNote')}>
          <Stack>
            <Text size="sm">{t('reviewAssistHint')}</Text>
            {proposal.items.map((item, index) => (
              <Disclosure key={index} title={item.criterion}>
                <Text>{item.question}</Text>
                <Text>{item.excerpt || t('reviewNoExcerpt')}</Text>
              </Disclosure>
            ))}
            <Row>
              <Button tone="quiet" onClick={() => onUse(proposal.comment)}>
                {t('useComment')}
              </Button>
              <Button tone="quiet" onClick={() => setProposal(undefined)}>
                {t('rejectSuggestion')}
              </Button>
            </Row>
          </Stack>
        </Notice>
      )}
    </Stack>
  );
};
