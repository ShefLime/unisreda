import type { ReactNode } from 'react';
import { PracticeProgress } from './progress-header';
import { PracticeResult } from './result';
import { OralPracticePrompt } from './oral-prompt';

import { readText } from '@/shared/lib/data';
import { useLeaveWarning } from '@/shared/lib/navigation';

import {
  Button,
  AnswerGuard,
  Card,
  FlipCard,
  ChoiceOption,
  Heading,
  Notice,
  Row,
  Stack,
  Text,
  Textarea,
  TextInput,
} from '@/shared/ui';

import { usePracticeRunner } from '../model/use-practice-runner';
import type { IPracticeRunnerProps } from '../model/use-practice-runner';
export const PracticeRunner = (props: IPracticeRunnerProps & { meta?: ReactNode }) => {
  const { row, preview = false } = props;
  const session = usePracticeRunner(props);
  useLeaveWarning(!preview && !session.done, session.t('leavePracticeWarning'));
  if (session.done)
    return (
      <PracticeResult
        row={row}
        points={session.points}
        total={session.total}
        explanation={session.resultExplanation}
        responses={session.responses}
        celebrate={!preview}
        preview={preview}
      />
    );
  return (
    <AnswerGuard
      active={!preview && !session.cards}
      message={session.t('answerClipboardRestricted')}
    >
      <Card>
        <Stack>
          <PracticeProgress
            meta={props.meta}
            preview={preview}
            exam={row.kind === 'exam'}
            seconds={session.seconds}
            index={session.index}
            total={session.total}
          />
          {preview && <Heading level={3}>{readText(row.title, session.locale)}</Heading>}
          {session.cards ? (
            <>
              <FlipCard
                front={session.cardText[0] ?? ''}
                back={session.cardText[1] ?? session.cardText[0] ?? ''}
                flipped={session.flipped}
                label={session.t('flipCard')}
                sideLabel={session.t(session.flipped ? 'cardBack' : 'cardFront')}
                onFlip={() => session.setFlipped(!session.flipped)}
              />
              <Row justify="end">
                <Button
                  loading={session.busy}
                  onClick={() => {
                    void session.advance(true);
                  }}
                >
                  {session.t('recall')}
                </Button>
                <Button
                  tone="quiet"
                  disabled={session.busy}
                  onClick={() => {
                    void session.advance(false);
                  }}
                >
                  {session.t('repeat')}
                </Button>
              </Row>
            </>
          ) : (
            <>
              <Heading level={preview ? 3 : 2} size="sm">
                {session.prompt}
              </Heading>
              {session.quiz && session.question ? (
                <Stack>
                  {session.question.options.map((option, optionIndex) => (
                    <ChoiceOption
                      key={optionIndex}
                      selected={session.chosen === String(optionIndex)}
                      disabled={session.timeEnded}
                      onSelect={() => session.setChosen(String(optionIndex))}
                      label={readText(option, session.locale)}
                    />
                  ))}
                </Stack>
              ) : (
                <>
                  {row.kind === 'oral' && (
                    <OralPracticePrompt onListen={session.say} voiceError={session.voiceError} />
                  )}
                  {session.math ? (
                    <TextInput
                      label={session.t('yourAnswer')}
                      value={session.chosen}
                      onChange={session.setChosen}
                    />
                  ) : (
                    <Textarea
                      label={
                        row.kind === 'oral' ? session.t('spokenAnswer') : session.t('yourAnswer')
                      }
                      value={session.chosen}
                      onChange={session.setChosen}
                    />
                  )}
                </>
              )}
              {session.math && (
                <Button
                  tone="quiet"
                  onClick={() => {
                    session.setCoefficient((value) => value + 1);
                    session.setChosen('');
                    session.setRevealed(false);
                  }}
                >
                  {session.t('regenerateTask')}
                </Button>
              )}
              {!session.quiz && !session.math && (
                <>
                  <Button
                    tone="secondary"
                    disabled={!session.chosen.trim()}
                    onClick={() => session.setRevealed(true)}
                  >
                    {session.t('checkAnswer')}
                  </Button>
                  {session.revealed && (
                    <Notice title={session.t('selfCheck')}>
                      <Text>{session.t('selfReviewHint')}</Text>
                    </Notice>
                  )}
                </>
              )}
              <Row justify="end">
                {session.quiz || session.math ? (
                  <Button
                    loading={session.busy}
                    disabled={!session.chosen && !session.timeEnded}
                    onClick={() => {
                      void session.advance(false);
                    }}
                  >
                    {session.t(
                      session.timeEnded || session.index + 1 >= session.total ? 'finish' : 'next',
                    )}
                  </Button>
                ) : (
                  session.revealed && (
                    <>
                      <Button
                        loading={session.busy}
                        onClick={() => {
                          void session.advance(true);
                        }}
                      >
                        {session.t('answerMatches')}
                      </Button>
                      <Button
                        tone="secondary"
                        disabled={session.busy}
                        onClick={() => {
                          void session.advance(false);
                        }}
                      >
                        {session.t('answerNeedsPractice')}
                      </Button>
                    </>
                  )
                )}
              </Row>
            </>
          )}
        </Stack>
      </Card>
    </AnswerGuard>
  );
};
