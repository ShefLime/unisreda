import { lessonFromDraft } from '@/entities/lesson';
import { TeacherSources } from './teacher-sources';
import { useState } from 'react';
import type { ILesson, ILessonDraftApi } from '@/entities/lesson';
import { usePracticeCopy } from '@/entities/practice';
import type { IPractice, IPracticeGenerationApi } from '@/entities/practice';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Select, Stack, Textarea, TextInput, FormActions } from '@/shared/ui';
import { TopicPicker } from './topic-picker';
import { practiceRequest } from './practice-request';
import { TeacherDrafts } from './teacher-drafts';
import type { IPortalContext } from './types';
export const TeacherPreparation = ({
  ctx,
  onClose,
  lessons,
  practices,
}: {
  ctx: IPortalContext;
  onClose: () => void;
  lessons: ILessonDraftApi;
  practices: IPracticeGenerationApi;
}) => {
  const { t, locale } = useLocale();
  const copy = usePracticeCopy();
  const [courseId, setCourseId] = useState(ctx.courseId || ctx.data.course.rows[0]?.id || '');
  const [topicId, setTopicId] = useState('');
  const [kind, setKind] = useState('lesson');
  const [request, setRequest] = useState('');
  const [duration, setDuration] = useState('90');
  const [selected, setSelected] = useState<string[] | null>(null);
  const [lesson, setLesson] = useState<ILesson>();
  const [drafts, setDrafts] = useState<IPractice[]>([]);
  const [busy, setBusy] = useState(false);
  const course = ctx.data.course.rows.find((row) => row.id === courseId);
  const generation = practiceRequest(
    ctx,
    courseId,
    topicId,
    request.trim() || (course ? readText(course.title, locale) : t('draft')),
    locale,
    copy,
    Number(duration),
  );
  const sources = generation.sources.filter(
    (row) => selected === null || selected.includes(row.id),
  );
  const clear = () => {
    setLesson(undefined);
    setDrafts([]);
  };
  const prepare = async () => {
    if (!sources.length || !Number.isFinite(Number(duration)) || Number(duration) < 5) {
      ctx.notify(t('noSource'));
      return;
    }
    setBusy(true);
    clear();
    try {
      if (kind === 'practice') setDrafts(await practices.package({ ...generation, sources }));
      else {
        const draft = await lessons.prepare({
          courseId,
          topicId,
          title: generation.title,
          duration: Number(duration),
          request,
          sources,
        });
        setLesson(lessonFromDraft(courseId, draft));
      }
    } catch {
      ctx.notify(t('generationFailed'));
    } finally {
      setBusy(false);
    }
  };
  if (lesson || drafts.length)
    return (
      <Stack>
        <Button tone="quiet" onClick={clear}>
          {t('changeRequest')}
        </Button>
        <TeacherDrafts
          ctx={ctx}
          lesson={lesson}
          practices={drafts}
          onChange={setDrafts}
          onClose={onClose}
        />
      </Stack>
    );
  return (
    <Stack>
      <Select
        label={t('course')}
        value={courseId}
        onChange={(value) => {
          setCourseId(value);
          setTopicId('');
          setSelected(null);
          clear();
        }}
        options={ctx.data.course.rows.map((row) => ({
          value: row.id,
          label: readText(row.title, locale),
        }))}
      />
      <TopicPicker
        course={course}
        value={topicId}
        onChange={(value) => {
          setTopicId(value);
          setSelected(null);
          clear();
        }}
      />
      <Select
        label={t('preparationKind')}
        value={kind}
        onChange={(value) => {
          setKind(value);
          clear();
        }}
        options={[
          { value: 'lesson', label: t('prepareLesson') },
          { value: 'practice', label: t('createPractice') },
          { value: 'review', label: t('reviewWorks') },
          { value: 'analysis', label: t('groupProblems') },
        ]}
      />
      {kind === 'review' || kind === 'analysis' ? (
        <Button
          onClick={() => {
            ctx.go(kind === 'review' ? 'review' : 'analytics', '', courseId);
            onClose();
          }}
        >
          {t('open')}
        </Button>
      ) : (
        <>
          <Textarea
            label={t('preparationRequest')}
            value={request}
            onChange={(value) => {
              setRequest(value);
              clear();
            }}
          />
          <TextInput
            label={t('duration')}
            type="number"
            value={duration}
            onChange={(value) => {
              setDuration(value);
              clear();
            }}
          />
          <TeacherSources
            sources={generation.sources}
            selected={selected}
            onChange={(value) => {
              setSelected(value);
              clear();
            }}
          />
          <FormActions>
            <Button
              loading={busy}
              disabled={!sources.length}
              onClick={() => {
                void prepare();
              }}
            >
              {t('generateDraft')}
            </Button>
          </FormActions>
        </>
      )}
    </Stack>
  );
};
