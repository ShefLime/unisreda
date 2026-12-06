import intents from '../data/intents.json';
import { allowsAssistance } from './policy';
import type { IAssistantReply, IAssistantRequest, IAssistantCopy } from '../data/context';
export const sourceReply = (request: IAssistantRequest, copy: IAssistantCopy): IAssistantReply => {
  const { context, action, prompt } = request;
  if (!allowsAssistance(context.policy, action))
    return { text: copy.denied, references: [], decision: 'blocked' };
  const recentError = context.errors.at(-1);
  const focus = prompt.trim() || recentError?.question || context.topicTitle;
  const words = focus.toLocaleLowerCase().match(/[\p{L}]{4,}/gu) ?? [];
  const source =
    context.sources.find((source) =>
      words.some((word) => `${source.title} ${source.text}`.toLocaleLowerCase().includes(word)),
    ) ?? (!prompt.trim() ? context.sources[0] : undefined);
  if (!source) return { text: copy.noSource, references: [], decision: 'no-source' };
  const quote = source.text.slice(0, 900);
  let text = quote;
  if (action === 'question')
    text = `${recentError ? `${copy.revisitError}\n${recentError.question}\n` : ''}${context.progress.application !== null && context.progress.application < 60 ? copy.apply : copy.question}\n${quote}`;
  if (action === 'hint') text = `${copy.hint}\n${source.text.split(/(?<=[.!?])\s+/u)[0] ?? quote}`;
  if (action === 'step') text = `${copy.checkDraft}\n${copy.missingEvidence}\n${quote}`;
  if (action === 'example') {
    const indices = intents.example
      .map((marker) => source.text.toLocaleLowerCase().indexOf(marker.toLocaleLowerCase()))
      .filter((index) => index >= 0);
    const index = indices.length ? Math.min(...indices) : -1;
    if (index < 0) return { text: copy.noSource, references: [], decision: 'no-source' };
    text = source.text.slice(index, index + 900);
  }
  return {
    text,
    references: [{ id: source.id, title: source.title, version: source.version, quote }],
    decision: 'allowed',
  };
};
export const validateAssistantReply = (
  reply: IAssistantReply,
  request: IAssistantRequest,
  copy: IAssistantCopy,
): IAssistantReply => {
  if (!allowsAssistance(request.context.policy, request.action))
    return { text: copy.denied, references: [], decision: 'blocked' };
  const valid = reply.references.every((ref) =>
    request.context.sources.some(
      (source) =>
        source.id === ref.id &&
        source.version === ref.version &&
        ref.quote.trim().length > 0 &&
        source.text.includes(ref.quote),
    ),
  );
  if (!valid || (reply.decision === 'allowed' && !reply.references.length))
    return { text: copy.noSource, references: [], decision: 'no-source' };
  return reply;
};
