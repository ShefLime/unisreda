import { useState } from 'react';
import { LessonEditor } from '@/entities/lesson';
import type { ILesson } from '@/entities/lesson';
import type { IPractice } from '@/entities/practice';
import { localText, readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import { Button, Disclosure, FormActions, Stack, Text, Textarea, TextInput } from '@/shared/ui';
import type { IPortalContext } from './types';
export const TeacherDrafts = ({
  ctx,
  lesson,
  practices,
  onChange,
  onClose,
}: {
  ctx: IPortalContext;
  lesson: ILesson | undefined;
  practices: IPractice[];
  onChange: (rows: IPractice[]) => void;
  onClose: () => void;
}) => {
  const { t, label, locale } = useLocale();
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    const saved = await ctx.run(async () => {
      for (const row of practices) await ctx.data.practice.save(row);
    });
    setBusy(false);
    if (saved) {
      onClose();
      ctx.go('practice', '', practices[0]?.courseId ?? '');
    }
  };
  return (
    <Stack>
      {lesson && (
        <LessonEditor
          key={lesson.id}
          initial={lesson}
          courseId={lesson.courseId}
          materials={ctx.data.material.rows
            .filter((row) => row.courseId === lesson.courseId)
            .map((row) => ({ id: row.id, title: readText(row.title, locale) }))}
          practices={ctx.data.practice.rows
            .filter((row) => row.courseId === lesson.courseId && row.visibility !== 'personal')
            .map((row) => ({ id: row.id, title: readText(row.title, locale) }))}
          onSave={async (row) => {
            const saved = await ctx.run(() => ctx.data.lesson.save(row));
            if (saved) {
              onClose();
              ctx.go('lessons', '', row.courseId);
            }
            return saved;
          }}
          onCancel={onClose}
        />
      )}
      {practices.length > 0 && (
        <>
          <Text size="sm" tone="muted">
            {t('draftHint')}
          </Text>
          {practices.map((row) => (
            <Disclosure key={row.id} title={`${label(row.kind)} · ${readText(row.title, locale)}`}>
              <TextInput
                label={t('title')}
                value={readText(row.title, locale)}
                onChange={(value) =>
                  onChange(
                    practices.map((item) =>
                      item.id === row.id ? { ...item, title: localText(value) } : item,
                    ),
                  )
                }
              />
              <Textarea
                label={t('question')}
                value={readText(row.prompt, locale)}
                onChange={(value) =>
                  onChange(
                    practices.map((item) =>
                      item.id === row.id ? { ...item, prompt: localText(value) } : item,
                    ),
                  )
                }
              />
              <Text size="sm">
                {t('questions')}: {row.questions.length}
              </Text>
            </Disclosure>
          ))}
          <FormActions>
            <Button
              loading={busy}
              disabled={practices.some((row) => !readText(row.title, locale).trim())}
              onClick={() => {
                void save();
              }}
            >
              {t('saveDraft')}
            </Button>
          </FormActions>
        </>
      )}
    </Stack>
  );
};
