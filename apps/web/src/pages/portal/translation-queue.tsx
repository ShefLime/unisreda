import { CollectionPanel } from '@/shared/ui';
import { useState } from 'react';
import {
  MaterialTranslationDialog,
  materialTranslationLanguages,
  materialTranslations,
} from '@/entities/material';
import { readText } from '@/shared/lib/data';
import { LanguageMarker, useLocale } from '@/shared/project';
import { Badge, IconButton, Card, Grid, Heading, Notice, Row, Stack } from '@/shared/ui';
import type { IPortalContext } from './types';
export const TranslationQueue = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label, locale } = useLocale();
  const [selected, setSelected] = useState('');
  const rows = ctx.data.material.rows.filter(
    (row) => !ctx.courseId || row.courseId === ctx.courseId,
  );
  const row = rows.find((row) => row.id === selected);
  return (
    <CollectionPanel
      label={t('translations')}
      header={<Notice title={t('translations')}>{t('translationNeedsModel')}</Notice>}
    >
      <Grid columns={2}>
        {rows.map((item) => (
          <Card key={item.id}>
            <Stack>
              <Heading level={3}>{readText(item.title, locale)}</Heading>
              <Row>
                {materialTranslationLanguages
                  .filter((language) => language !== item.language)
                  .map((language) => {
                    const translation = materialTranslations(item).find(
                      (row) => row.language === language,
                    );
                    return (
                      <Row key={language}>
                        <LanguageMarker code={language} />
                        <Badge>{label(translation?.status ?? 'missing')}</Badge>
                      </Row>
                    );
                  })}
              </Row>
              <IconButton
                onClick={() => {
                  setSelected(item.id);
                }}
                icon="edit"
                label={t('edit')}
              />
            </Stack>
          </Card>
        ))}
      </Grid>
      <MaterialTranslationDialog
        item={row}
        onSave={(item) => ctx.run(() => ctx.data.material.save(item))}
        onClose={() => setSelected('')}
      />
    </CollectionPanel>
  );
};
