import type { ReactNode } from 'react';
import { selectApi, useDataSource } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { sourceReply, validateAssistantReply } from '../model/reply';
import type { IAssistantApi } from '../data/context';
export const AssistantGateway = ({
  api,
  children,
}: {
  api?: IAssistantApi;
  children: (gateway: IAssistantApi) => ReactNode;
}) => {
  const { t } = useLocale();
  const source = useDataSource({ domain: 'assistant', operation: 'reply' });
  const copy = {
    noSource: t('noSource'),
    denied: t('policyDenied'),
    hint: t('aiHint'),
    question: t('aiQuestion'),
    checkDraft: t('draftReviewPrompt'),
    missingEvidence: t('draftEvidencePrompt'),
    apply: t('applicationQuestion'),
    revisitError: t('revisitError'),
  };
  const mock: IAssistantApi = { reply: async (request) => sourceReply(request, copy) };
  return children({
    reply: async (request) =>
      validateAssistantReply(
        await selectApi(source, { mock, ...(api ? { api } : {}) }).reply(request),
        request,
        copy,
      ),
  });
};
