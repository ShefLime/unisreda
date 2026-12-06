import { useState } from 'react';
import type { ICourse } from '@/entities/course';
import { CourseCover, CourseCoverGallery } from '@/entities/course';
import { readText } from '@/shared/lib/data';
import { useCoverCopy, useCoverPrompt, useLocale } from '@/shared/project';
import { Button, CoverEditor, CoverPrompt, Dialog, FormActions, Stack } from '@/shared/ui';
import type { IPortalContext } from './types';
export const CourseCoverDialog = ({
  ctx,
  course,
  onClose,
}: {
  ctx: IPortalContext;
  course: ICourse;
  onClose: () => void;
}) => {
  const { t, locale } = useLocale();
  const copy = useCoverCopy();
  const generator = useCoverPrompt();
  const [coverImage, setCoverImage] = useState(course.coverImage ?? '');
  const [coverStyle, setCoverStyle] = useState(course.coverStyle ?? '');
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState(false);
  const save = async () => {
    setBusy(true);
    try {
      if (await ctx.run(() => ctx.data.course.save({ ...course, coverImage, coverStyle })))
        onClose();
    } finally {
      setBusy(false);
    }
  };
  return (
    <Dialog
      opened
      title={`${t('coverImage')}: ${readText(course.title, locale)}`}
      closeLabel={t('close')}
      onClose={onClose}
    >
      <Stack>
        <CourseCoverGallery
          id={course.id}
          title={readText(course.title, locale)}
          value={coverImage ? 'custom' : coverStyle}
          disabled={busy || pending}
          onChange={(value) => {
            setCoverImage('');
            setCoverStyle(value);
          }}
        />
        <CoverPrompt
          initialPrompt={readText(course.title, locale)}
          disabled={busy || pending}
          copy={generator.copy}
          createExample={generator.createExample}
          onApply={(image) => {
            setCoverImage(image);
            setCoverStyle('');
          }}
        />
        <CoverEditor
          value={coverImage}
          onChange={(value) => {
            setCoverImage(value);
            setCoverStyle('');
          }}
          onPendingChange={setPending}
          copy={copy}
          fallback={
            <CourseCover
              id={course.id}
              title={readText(course.title, locale)}
              variant={coverStyle}
            />
          }
        />
        <FormActions>
          <Button tone="quiet" disabled={busy} onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button
            loading={busy}
            disabled={pending}
            onClick={() => {
              void save();
            }}
          >
            {t('save')}
          </Button>
        </FormActions>
      </Stack>
    </Dialog>
  );
};
