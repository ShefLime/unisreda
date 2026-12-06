import { useEffect, useRef, useState } from 'react';
import { createId, readText } from '@/shared/lib/data';
import { speak } from '@/shared/lib/speech';
import { useLocale } from '@/shared/project';
import type { IPractice } from '../data/types';
import type { IPracticeSession } from '../data/session';
import { practiceSignature } from './session';
export interface IPracticeResult {
  attemptId: string;
  responses: { questionId: string; answer: string; correct: boolean | null }[];
  answers: string[];
  score: number;
  total: number;
  durationSeconds: number;
}
export interface IPracticeRunnerProps {
  row: IPractice;
  onComplete: (result: IPracticeResult) => Promise<boolean>;
  preview?: boolean;
  userId?: string;
  initialSession?: IPracticeSession | undefined;
  onProgress?: (session: IPracticeSession) => Promise<void>;
}
export const usePracticeRunner = ({
  row,
  onComplete,
  userId,
  initialSession: initial,
  onProgress,
}: IPracticeRunnerProps) => {
  const { t, locale } = useLocale();
  const [startedAt] = useState(() => initial?.startedAt ?? Date.now());
  const [attemptId] = useState(() => initial?.attemptId ?? createId());
  const persisted = useRef('');
  const saveQueue = useRef(Promise.resolve());
  const [index, setIndex] = useState(initial?.index ?? 0);
  const [answers, setAnswers] = useState<string[]>(initial?.answers ?? []);
  const [responses, setResponses] = useState<IPracticeResult['responses']>(
    initial?.responses ?? [],
  );
  const [chosen, setChosen] = useState(initial?.chosen ?? '');
  const [revealed, setRevealed] = useState(initial?.revealed ?? false);
  const [done, setDone] = useState(false);
  const [flipped, setFlipped] = useState(initial?.flipped ?? false);
  const [points, setPoints] = useState(initial?.points ?? 0);
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(() =>
    Math.max(0, Math.ceil((startedAt + row.minutes * 60000 - Date.now()) / 1000)),
  );
  const [coefficient, setCoefficient] = useState(initial?.coefficient ?? 3);
  const [voiceError, setVoiceError] = useState(false);
  const quiz = row.kind === 'quiz' || row.kind === 'exam';
  const cards = row.kind === 'cards';
  const math = row.kind === 'task' && row.taskTemplate === 'derivative';
  const total = quiz ? row.questions.length : cards ? row.cards.length : 1;
  const question = row.questions[index];
  const timeEnded = row.kind === 'exam' && seconds === 0;
  useEffect(() => {
    if (row.kind !== 'exam' || done) return;
    const deadline = startedAt + row.minutes * 60000;
    const timer = globalThis.setInterval(
      () => setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000))),
      1000,
    );
    return () => globalThis.clearInterval(timer);
  }, [row.kind, row.minutes, startedAt, done]);
  useEffect(() => {
    if (!onProgress || !userId || done || busy) return;
    const snapshot: IPracticeSession = {
      id: `${userId}/${row.id}`,
      userId,
      practiceId: row.id,
      signature: practiceSignature(row),
      attemptId,
      startedAt,
      index,
      answers,
      responses,
      chosen,
      revealed,
      flipped,
      points,
      coefficient,
    };
    const signature = JSON.stringify(snapshot);
    if (persisted.current === signature) return;
    persisted.current = signature;
    saveQueue.current = saveQueue.current
      .catch(() => undefined)
      .then(() => onProgress(snapshot))
      .catch(() => undefined);
  }, [
    row,
    userId,
    onProgress,
    done,
    busy,
    attemptId,
    startedAt,
    index,
    answers,
    responses,
    chosen,
    revealed,
    flipped,
    points,
    coefficient,
  ]);
  const currentCard = row.cards[index];
  const cardText = currentCard ? readText(currentCard, locale).split('→') : [];
  const prompt =
    quiz && question
      ? readText(question.prompt, locale)
      : math
        ? t('parameterTask').replace('{n}', String(coefficient))
        : readText(row.prompt, locale);
  const finish = async (
    score: number,
    nextAnswers: string[],
    evidence: IPracticeResult['responses'],
  ) => {
    setBusy(true);
    await saveQueue.current;
    const saved = await onComplete({
      attemptId,
      answers: nextAnswers,
      responses: evidence,
      score,
      total: Math.max(total, 1),
      durationSeconds: Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
    });
    setBusy(false);
    if (saved) {
      setPoints(score);
      setAnswers(nextAnswers);
      setResponses(evidence);
      setDone(true);
    }
  };
  const advance = async (remembered: boolean) => {
    const correct = quiz
      ? chosen === String(question?.correct)
      : math
        ? chosen.toLowerCase().replaceAll(' ', '').replaceAll('*', '') === `${coefficient * 2}x`
        : remembered;
    const nextAnswers = [...answers, chosen || String(remembered)];
    const evidence = [
      ...responses,
      {
        questionId: quiz ? (question?.id ?? row.id) : cards ? `${row.id}/card/${index}` : row.id,
        answer: chosen || String(remembered),
        correct: quiz || math ? correct : null,
      },
    ];
    const nextPoints = points + (correct ? 1 : 0);
    if (timeEnded || index + 1 >= total) {
      await finish(nextPoints, nextAnswers, evidence);
      return;
    }
    setAnswers(nextAnswers);
    setResponses(evidence);
    setPoints(nextPoints);
    setIndex(index + 1);
    setChosen('');
    setRevealed(false);
    setFlipped(false);
  };
  const say = () => {
    if (!speak(prompt, locale)) setVoiceError(true);
  };

  const resultExplanation = math
    ? t('parameterAnswer').replace('{n}', String(coefficient * 2))
    : readText(row.explanation, locale);
  return {
    t,
    locale,
    index,
    chosen,
    revealed,
    done,
    flipped,
    points,
    busy,
    seconds,
    coefficient,
    voiceError,
    quiz,
    cards,
    math,
    total,
    question,
    timeEnded,
    cardText,
    prompt,
    advance,
    say,
    setChosen,
    setRevealed,
    setFlipped,
    setCoefficient,
    resultExplanation,
    responses,
  };
};
