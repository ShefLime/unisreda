import { createId, localText } from '@/shared/lib/data';
import type { IPractice, IPracticeQuestion } from '../data/types';
import type {
  IPracticeGenerationRequest,
  IPracticeSource,
  IPracticeGenerationApi,
} from '../data/generation-types';
const facts = (sources: IPracticeSource[]) =>
  sources.flatMap((source) =>
    source.text
      .split(/(?<=[.!?])\s+|\n+/u)
      .map((text) => ({ source, text: text.trim() }))
      .filter((row) => row.text.length > 25),
  );
export const createSourceQuiz = (request: IPracticeGenerationRequest): IPractice => {
  if (request.personal && !['free', 'study'].includes(request.policy))
    throw new Error('POLICY_DENIED');
  const snippets = facts(request.sources);
  const vocabulary = [
    ...new Set(snippets.flatMap(({ text }) => text.match(/[\p{L}]{5,}/gu) ?? [])),
  ];
  if (!snippets.length || vocabulary.length < 4) throw new Error('INSUFFICIENT_SOURCES');
  const questions: IPracticeQuestion[] = snippets.slice(0, 6).map(({ source, text }, index) => {
    const words = text.match(/[\p{L}]{5,}/gu) ?? [];
    const answer = words[Math.floor(words.length / 2)] ?? vocabulary[0] ?? '';
    const options = [
      answer,
      ...vocabulary
        .filter((word) => word.toLocaleLowerCase() !== answer.toLocaleLowerCase())
        .slice(index, index + 3),
    ];
    if (options.length < 3)
      options.push(
        ...vocabulary.filter((word) => !options.includes(word)).slice(0, 4 - options.length),
      );
    const offset = index % options.length;
    const ordered = [...options.slice(offset), ...options.slice(0, offset)];
    return {
      id: createId(),
      prompt: localText(`${request.copy.cloze}\n${text.replace(answer, '…')}`),
      options: ordered.map(localText),
      correct: ordered.indexOf(answer),
      explanation: localText(`${request.copy.explanation}: ${text}`),
      sourceId: source.id,
    };
  });
  return {
    id: createId(),
    courseId: request.courseId,
    topicId: request.topicId,
    title: localText(request.title),
    kind: 'quiz',
    policy: request.policy,
    difficulty: 'basic',
    minutes: request.minutes,
    attemptLimit: 3,
    required: false,
    reveal: 'after',
    published: false,
    ownerId: request.ownerId,
    visibility: request.personal ? 'personal' : 'course',
    language: request.language,
    questions,
    prompt: questions[0]?.prompt ?? localText(''),
    options: questions[0]?.options ?? [],
    correct: questions[0]?.correct ?? 0,
    explanation: questions[0]?.explanation ?? localText(''),
    cards: [],
    sourceIds: request.sources.map((source) => source.id),
  };
};
export const createSourcePackage = (request: IPracticeGenerationRequest): IPractice[] => {
  const quiz = createSourceQuiz(request);
  const snippets = facts(request.sources);
  const sentence = snippets[0]?.text ?? '';
  const first = quiz.questions[0];
  const correct = first?.options[first.correct];
  const wrong = first?.options.find((_, index) => index !== first.correct);
  const mistake = correct && wrong ? sentence.replace(correct.ru, wrong.ru) : sentence;
  const formats = [
    { kind: 'cards', title: request.copy.cards, prompt: '', explanation: sentence },
    {
      kind: 'task',
      title: request.copy.task,
      prompt: `${request.copy.apply}\n${sentence}`,
      explanation: sentence,
    },
    {
      kind: 'mistakes',
      title: request.copy.mistakes,
      prompt: `${request.copy.findError}\n${mistake}`,
      explanation: sentence,
    },
    {
      kind: 'oral',
      title: request.copy.oral,
      prompt: `${request.copy.explainAloud}\n${sentence}`,
      explanation: sentence,
    },
    { kind: 'exam', title: request.copy.exam, prompt: '', explanation: sentence },
    {
      kind: 'task',
      title: request.copy.caseTitle,
      prompt: `${request.copy.apply}\n${request.sources.map((source) => source.text).join('\n')}`,
      explanation: sentence,
    },
  ];
  return [
    quiz,
    ...formats.map((format) => ({
      ...quiz,
      id: createId(),
      title: localText(format.title),
      kind: format.kind,
      policy: format.kind === 'exam' ? 'exam' : request.policy,
      prompt: localText(format.prompt),
      explanation: localText(format.explanation),
      cards:
        format.kind === 'cards'
          ? snippets
              .slice(0, 8)
              .map(({ text }) => localText(`${text.match(/[\p{L}]{5,}/gu)?.[0] ?? text} → ${text}`))
          : [],
    })),
  ];
};
export const localPracticeGeneration: IPracticeGenerationApi = {
  quiz: async (request) => createSourceQuiz(request),
  package: async (request) => createSourcePackage(request),
};
