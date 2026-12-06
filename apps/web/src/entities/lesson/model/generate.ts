import { createId, localText } from '@/shared/lib/data';
import type { ILesson } from '../data/types';
import type { ILessonDraft } from '../data/generation';
import type { ILessonDraftApi, ILessonDraftCopy } from '../data/generation';
export const lessonDraftAdapter = (copy: ILessonDraftCopy): ILessonDraftApi => ({
  prepare: async (request) => {
    const facts = request.sources.flatMap((source) =>
      source.text
        .split(/(?<=[.!?])\s+|\n+/u)
        .filter((text) => text.length > 25)
        .map((text) => ({ text, source })),
    );
    if (!facts.length) throw new Error('INSUFFICIENT_SOURCES');
    const minutes = Math.max(5, Math.round(request.duration));
    const explore = Math.floor(minutes * 0.3);
    const discuss = Math.floor(minutes * 0.25);
    const apply = Math.floor(minutes * 0.3);
    return {
      title: request.title,
      duration: minutes,
      topicId: request.topicId,
      goals: `${copy.goal}: ${request.sources.map((row) => row.title).join('; ')}`,
      plan: [
        `${explore}: ${copy.explore}`,
        `${discuss}: ${copy.discuss}`,
        `${apply}: ${copy.apply}`,
        `${minutes - explore - discuss - apply}: ${copy.reflect}`,
      ].join('\n'),
      cases: facts
        .slice(0, 2)
        .map((row) => `${row.source.title}\n${row.text}\n${copy.compare}`)
        .join('\n\n'),
      questions: facts
        .slice(0, 3)
        .map((row) => `${copy.question}\n${row.text}`)
        .join('\n\n'),
      practiceSuggestion: `${copy.apply}\n${request.request || request.title}`,
      materialIds: request.sources.map((row) => row.id),
    };
  },
});

export const lessonFromDraft = (courseId: string, draft: ILessonDraft): ILesson => ({
  id: createId(),
  courseId,
  topicId: draft.topicId,
  title: localText(draft.title),
  goals: localText(draft.goals),
  plan: localText(draft.plan),
  cases: localText(draft.cases),
  questions: localText(draft.questions),
  practiceSuggestion: localText(draft.practiceSuggestion),
  materialIds: draft.materialIds,
  duration: draft.duration,
  published: false,
  practiceId: '',
  meetingUrl: '',
  date: '',
});
