import { CollectionPanel } from '@/shared/ui';
import { useState } from 'react';
import { materialTranslations } from '@/entities/material';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import {
  Badge,
  Button,
  IconButton,
  Card,
  Dialog,
  Grid,
  Heading,
  Notice,
  Row,
  Select,
  Stack,
  Textarea,
  FormActions,
} from '@/shared/ui';
import type { IPortalContext } from './types';
const translationLanguages = ['EN', 'FR', 'CN', 'RU'];
export const TranslationQueue = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, label, locale } = useLocale();
  const [selected, setSelected] = useState('');
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('EN');
  const [busy, setBusy] = useState(false);
  const rows = ctx.data.material.rows.filter(
    (row) => !ctx.courseId || row.courseId === ctx.courseId,
  );
  const row = rows.find((row) => row.id === selected);
  const changeLanguage = (value: string) => {
    setLanguage(value);
    setText(
      row ? (materialTranslations(row).find((item) => item.language === value)?.body ?? '') : '',
    );
  };
  const save = async (status: string) => {
    if (!row || !text.trim()) return;
    setBusy(true);
    const saved = await ctx.run(() =>
      ctx.data.material.save({
        ...row,
        translations: [
          ...materialTranslations(row).filter((item) => item.language !== language),
          { language, body: text.trim(), status },
        ],
      }),
    );
    setBusy(false);
    if (saved) setSelected('');
  };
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
                {translationLanguages
                  .filter((language) => language !== item.language)
                  .map((language) => {
                    const translation = materialTranslations(item).find(
                      (row) => row.language === language,
                    );
                    return (
                      <Badge key={language}>
                        {language} · {label(translation?.status ?? 'missing')}
                      </Badge>
                    );
                  })}
              </Row>
              <IconButton
                onClick={() => {
                  const target = item.language === 'EN' ? 'RU' : 'EN';
                  setSelected(item.id);
                  setLanguage(target);
                  setText(
                    materialTranslations(item).find((row) => row.language === target)?.body ?? '',
                  );
                }}
                icon="edit"
                label={t('edit')}
              />
            </Stack>
          </Card>
        ))}
      </Grid>
      <Dialog
        opened={Boolean(row)}
        title={t('translations')}
        closeLabel={t('close')}
        onClose={() => setSelected('')}
      >
        {row && (
          <Stack>
            <Select
              label={t('language')}
              value={language}
              onChange={changeLanguage}
              options={translationLanguages
                .filter((language) => language !== row.language)
                .map((value) => ({ value, label: value }))}
            />
            <Textarea label={t('translationText')} value={text} onChange={setText} />
            <FormActions>
              <Button
                tone="secondary"
                disabled={!text.trim() || busy}
                onClick={() => {
                  void save('pending');
                }}
              >
                {t('saveDraft')}
              </Button>
              <Button
                disabled={!text.trim()}
                loading={busy}
                onClick={() => {
                  void save('approved');
                }}
              >
                {t('approve')}
              </Button>
            </FormActions>
          </Stack>
        )}
      </Dialog>
    </CollectionPanel>
  );
};
