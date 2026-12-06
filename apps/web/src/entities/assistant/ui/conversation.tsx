import { useMediaQuery } from '@/shared/lib/browser';
import { useState } from 'react';
import { useLocale } from '@/shared/project';
import { Button, Notice, ReadingWorkspace, Stack, Textarea } from '@/shared/ui';
import { allowsAssistance } from '../model/policy';
import { PolicySummary } from './policy';
import { AssistantContext } from './context-summary';
import { AssistantSources } from './sources';
import { AssistantMessages } from './messages';
import { useConversation } from './use-conversation';
import type { ICourseConversationProps } from './use-conversation';
const actions = [
  { id: 'explain', key: 'explain' },
  { id: 'example', key: 'example' },
  { id: 'question', key: 'askMe' },
  { id: 'step', key: 'checkDraft' },
  { id: 'hint', key: 'hintsUsed' },
  { id: 'source', key: 'showSource' },
];
export const CourseConversation = (props: ICourseConversationProps) => {
  const { t, label } = useLocale();
  const compact = useMediaQuery('(max-width: 960px)');
  const session = useConversation(props);
  const { context } = props;
  const [sourceId, setSourceId] = useState(context.sources[0]?.id ?? '');
  const [panel, setPanel] = useState('conversation');
  if (context.policy === 'exam')
    return (
      <Notice title={t('policyDenied')} tone="warning">
        {t('policyExam')}
      </Notice>
    );
  const showSource = (id: string) => {
    setSourceId(id);
    setPanel('sources');
  };
  const conversation = (
    <Stack>
      <AssistantMessages rows={session.rows} onSource={showSource} />
      {session.error && (
        <Notice title={t('operationFailed')} tone="danger">
          {t('retry')}
        </Notice>
      )}
      <Textarea label={t('question')} value={session.prompt} onChange={session.setPrompt} />
      <Button
        loading={session.busy}
        disabled={!session.prompt.trim()}
        onClick={() => {
          void session.ask('explain');
        }}
      >
        {t('send')}
      </Button>
    </Stack>
  );
  const tools = (
    <Stack>
      {!compact && <PolicySummary value={context.policy} />}
      <AssistantContext context={context} />
      {actions.map((action) => (
        <Button
          key={action.id}
          tone="secondary"
          align="start"
          disabled={
            session.busy ||
            !allowsAssistance(context.policy, action.id) ||
            (action.id === 'hint' && session.hintUsed)
          }
          onClick={() => {
            setPanel('conversation');
            void session.ask(action.id);
          }}
        >
          {label(action.key)}
        </Button>
      ))}
      <Button
        leadingIcon="practice"
        loading={session.busy}
        disabled={!allowsAssistance(context.policy, 'question') || !context.sources.length}
        onClick={() => {
          void session.quiz();
        }}
      >
        {t('miniQuiz')}
      </Button>
    </Stack>
  );
  return (
    <Stack>
      {compact && <PolicySummary value={context.policy} />}
      <ReadingWorkspace
        labels={{
          sources: t('sources'),
          conversation: t('conversation'),
          tools: t('learningTools'),
          workspace: t('courseAI'),
        }}
        active={panel}
        onChange={setPanel}
        sources={
          <AssistantSources
            rows={context.sources}
            selectedId={sourceId}
            onSelect={setSourceId}
            onOpen={props.onSource}
          />
        }
        conversation={conversation}
        tools={tools}
      />
    </Stack>
  );
};
