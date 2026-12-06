import { useState } from 'react';
import { createId } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import type { IAssistantContext, IAssistantApi, IAssistantReply } from '../data/context';
import type { IAssistantEvent } from '../data/types';
import { assistantActivity } from '../model/passport';
import { allowsAssistance } from '../model/policy';
import intents from '../data/intents.json';
export interface ICourseConversationProps {
  context: IAssistantContext;
  gateway: IAssistantApi;
  history: IAssistantEvent[];
  onEvent: (event: IAssistantEvent) => Promise<boolean>;
  onSource: (id: string) => void;
  onQuiz: () => Promise<{ id: string; title: string } | undefined>;
  onPractice: (id: string) => void;
}
export const useConversation = (props: ICourseConversationProps) => {
  const { t } = useLocale();
  const { context } = props;
  const [prompt, setPrompt] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const rows = props.history.filter(
    (row) =>
      row.studentId === context.userId &&
      row.courseId === context.courseId &&
      assistantActivity(row) === context.activityId,
  );
  const hintUsed =
    context.policy === 'assignment' &&
    rows.some((row) => row.kind === 'hint' && row.decision !== 'no-source');
  const record = (action: string, request: string, reply: IAssistantReply) =>
    props.onEvent({
      id: createId(),
      studentId: context.userId,
      courseId: context.courseId,
      assignmentId: context.assignmentId,
      practiceId: context.practiceId,
      activityId: context.activityId,
      topicId: context.topicId,
      topicTitle: context.topicTitle,
      kind: reply.decision === 'blocked' ? 'blocked' : action,
      action,
      prompt: request,
      answer: reply.text,
      sourceId: reply.references[0]?.id ?? '',
      references: reply.references,
      decision: reply.decision,
      progress: context.progress,
      at: new Date().toISOString(),
      policy: context.policy,
    });
  const ask = async (action: string) => {
    if (busy) return;
    setBusy(true);
    setError(false);
    const actual = intents.answer.some((word) => prompt.toLocaleLowerCase().includes(word))
      ? 'answer'
      : action;
    try {
      const reply =
        hintUsed && actual === 'hint'
          ? { text: t('policyDenied'), references: [], decision: 'blocked' as const }
          : await props.gateway.reply({ context, action: actual, prompt });
      if (await record(actual, prompt, reply)) setPrompt('');
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };
  const quiz = async () => {
    if (busy || !allowsAssistance(context.policy, 'question')) return;
    setBusy(true);
    setError(false);
    try {
      const result = await props.onQuiz();
      if (!result) return;
      const saved = await record('quiz', prompt, {
        text: `${t('miniQuizCreated')}: ${result.title}`,
        references: context.sources.map((source) => ({
          id: source.id,
          title: source.title,
          version: source.version,
          quote: source.text.slice(0, 900),
        })),
        decision: 'allowed',
      });
      if (saved) props.onPractice(result.id);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };
  return { prompt, setPrompt, busy, error, rows, hintUsed, ask, quiz };
};
