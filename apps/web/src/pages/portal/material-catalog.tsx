import { PublicationActions } from './publication-actions';
import { CollectionPanel } from '@/shared/ui';
import { readText } from '@/shared/lib/data';
import { useState } from 'react';
import { MaterialEditor, MaterialTile, MaterialTranslationDialog } from '@/entities/material';
import type { IMaterial } from '@/entities/material';

import { useLocale } from '@/shared/project';
import {
  Badge,
  Button,
  IconButton,
  Toolbar,
  Dialog,
  EmptyState,
  Grid,
  Row,
  Select,
  Stack,
  SceneIllustration,
  TextInput,
} from '@/shared/ui';
import type { IPortalContext } from './types';

export const MaterialCatalog = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label, locale } = useLocale();
  const [editor, setEditor] = useState<IMaterial>();
  const [opened, setOpened] = useState(false);
  const [courseId, setCourseId] = useState(ctx.courseId || 'law');
  const [search, setSearch] = useState('');
  const [translationId, setTranslationId] = useState('');
  const openNewMaterial = () => {
    setEditor(undefined);
    setCourseId(ctx.courseId || 'law');
    setOpened(true);
  };
  const searching = Boolean(search.trim());
  const rows = ctx.data.material.rows.filter(
    (row) =>
      (!ctx.courseId || row.courseId === ctx.courseId) &&
      (ctx.role === 'teacher' || (row.published && row.studentAllowed !== false)) &&
      readText(row.title, locale)
        .toLocaleLowerCase(locale)
        .includes(search.trim().toLocaleLowerCase(locale)),
  );
  return (
    <CollectionPanel
      label={t('materials')}
      header={
        <Toolbar
          filters={
            <>
              {ctx.filter}
              <TextInput
                label={t('search')}
                placeholder={t('materialSearchPlaceholder')}
                value={search}
                onChange={setSearch}
                icon="search"
              />
            </>
          }
        >
          {ctx.role === 'teacher' && (rows.length > 0 || searching) && (
            <Button leadingIcon="plus" onClick={openNewMaterial}>
              {t('newMaterial')}
            </Button>
          )}
        </Toolbar>
      }
    >
      <Stack>
        <Grid columns={2}>
          {rows.map((row) => (
            <MaterialTile
              key={row.id}
              item={row}
              onOpen={() => ctx.go('material', row.id, row.courseId)}
              meta={
                <Row>
                  <Badge
                    tone={
                      row.kind === 'lecture'
                        ? 'accent'
                        : ['guide', 'method', 'glossary'].includes(row.kind)
                          ? 'assistance'
                          : 'neutral'
                    }
                    icon={row.kind === 'lecture' ? 'book' : 'file'}
                  >
                    {label(row.kind)}
                  </Badge>
                  <Badge tone={row.published ? 'positive' : 'neutral'}>
                    {t(row.published ? 'published' : 'draft')}
                  </Badge>
                </Row>
              }
              actions={
                ctx.role === 'teacher' && (
                  <>
                    <IconButton
                      icon="translate"
                      label={t('translations')}
                      onClick={() => setTranslationId(row.id)}
                    />
                    <IconButton
                      icon="edit"
                      label={t('edit')}
                      onClick={() => {
                        setEditor(row);
                        setCourseId(row.courseId);
                        setOpened(true);
                      }}
                    />
                    <PublicationActions
                      published={row.published}
                      onChange={(published) => {
                        void ctx.run(() => ctx.data.material.save({ ...row, published }));
                      }}
                    />
                  </>
                )
              }
            />
          ))}
        </Grid>
        {!rows.length && (
          <EmptyState
            visual={!searching && <SceneIllustration scene="library" compact />}
            inlineAction={searching}
            title={t(searching ? 'searchEmptyTitle' : 'materialsEmptyTitle')}
            description={t(
              searching
                ? 'searchEmptyHint'
                : ctx.role === 'teacher'
                  ? 'materialsEmptyTeacher'
                  : 'materialsEmptyStudent',
            )}
            actionLabel={t(
              searching ? 'clearSearch' : ctx.role === 'teacher' ? 'newMaterial' : 'overview',
            )}
            onAction={
              searching
                ? () => setSearch('')
                : ctx.role === 'teacher'
                  ? openNewMaterial
                  : () => ctx.go('course', 'overview', ctx.courseId)
            }
          />
        )}
        <MaterialTranslationDialog
          item={ctx.data.material.rows.find((row) => row.id === translationId)}
          onSave={(row) => ctx.run(() => ctx.data.material.save(row))}
          onClose={() => setTranslationId('')}
        />
        <Dialog
          opened={opened}
          title={t(editor ? 'edit' : 'newMaterial')}
          onClose={() => setOpened(false)}
          closeLabel={t('close')}
        >
          {opened && (
            <MaterialEditor
              key={editor?.id ?? 'new'}
              initial={editor}
              courseId={courseId}
              ownerId={ctx.identity.userId}
              contextControl={
                <Select
                  label={t('course')}
                  value={courseId}
                  onChange={setCourseId}
                  options={ctx.data.course.rows.map((item) => ({
                    value: item.id,
                    label: readText(item.title, locale),
                  }))}
                />
              }
              onSave={(row) => ctx.run(() => ctx.data.material.save(row))}
              onCancel={() => setOpened(false)}
            />
          )}
        </Dialog>
      </Stack>
    </CollectionPanel>
  );
};
