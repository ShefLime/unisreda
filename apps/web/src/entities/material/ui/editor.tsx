import { MaterialTranslationFields } from './translation-fields';
import type { ReactNode } from 'react';
import { materialTranslations } from '../model/translations';
import { useState } from 'react';
import { createId, localText, readText } from '@/shared/lib/data';
import { readFile } from '@/shared/lib/files';
import { useLanguageOptions, useLocale } from '@/shared/project';
import {
  Button,
  Checkbox,
  Disclosure,
  FileInput,
  Notice,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  FormActions,
} from '@/shared/ui';
import type { IMaterial } from '../data/types';
export const MaterialEditor = ({
  initial,
  courseId,
  ownerId,
  contextControl,
  onSave,
  onCancel,
}: {
  initial?: IMaterial | undefined;
  courseId: string;
  ownerId: string;
  contextControl?: ReactNode;
  onSave: (row: IMaterial) => Promise<boolean>;
  onCancel: () => void;
}) => {
  const { t, label, locale } = useLocale();
  const languageOptions = useLanguageOptions(false);
  const [title, setTitle] = useState(initial ? readText(initial.title, locale) : '');
  const [body, setBody] = useState(
    initial ? readText(initial.body, initial.language === 'EN' ? 'en' : 'ru') : '',
  );
  const [topic, setTopic] = useState(
    initial ? readText(initial.topic ?? initial.title, locale) : '',
  );
  const [language, setLanguage] = useState(initial?.language ?? locale.toUpperCase());
  const [studentAllowed, setStudentAllowed] = useState(initial?.studentAllowed ?? true);
  const [kind, setKind] = useState(initial?.kind ?? 'lecture');
  const [aiAllowed, setAiAllowed] = useState(initial?.aiAllowed ?? true);
  const [file, setFile] = useState({
    name: initial?.fileName ?? '',
    data: initial?.fileData ?? '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [translations, setTranslations] = useState(initial ? materialTranslations(initial) : []);
  const invalidateTranslations = () =>
    setTranslations((rows) => rows.map((row) => ({ ...row, status: 'missing' })));
  const changeBody = (value: string) => {
    setBody(value);
    invalidateTranslations();
  };
  const changeLanguage = (value: string) => {
    setLanguage(value);
    invalidateTranslations();
  };
  const load = async (value: File | undefined) => {
    if (!value) return;
    try {
      const loaded = await readFile(value);
      setFile(loaded);
      if (!title) setTitle(loaded.name);
      if (loaded.text) changeBody(loaded.text);
    } catch {
      setError(t('fileUnsupported'));
    }
  };
  const save = async () => {
    if (!title.trim() || (!body.trim() && !file.data)) {
      setError(t('required'));
      return;
    }
    setBusy(true);
    const saved = await onSave({
      id: initial?.id ?? createId(),
      courseId,
      title: initial ? { ...initial.title, [locale]: title.trim() } : localText(title.trim()),
      topic: localText(topic || title.trim()),
      studentAllowed,
      body: initial
        ? { ...initial.body, [language === 'EN' ? 'en' : 'ru']: body }
        : localText(body),
      kind,
      owner: ownerId,
      version: (initial?.version ?? 0) + 1,
      published: false,
      aiAllowed,
      language,
      translations: translations.filter((row) => row.language !== language),
      translationLanguage: initial?.translationLanguage ?? 'EN',
      translationBody:
        translations.find((row) => row.language === (initial?.translationLanguage ?? 'EN'))?.body ??
        '',
      translationStatus:
        translations.find((row) => row.language === (initial?.translationLanguage ?? 'EN'))
          ?.status ?? 'missing',
      fileName: file.name,
      fileData: file.data,
    });
    setBusy(false);
    if (saved) onCancel();
  };
  const options = [
    { value: 'lecture', label: t('lecture') },
    { value: 'article', label: t('article') },
    ...[
      'presentation',
      'guide',
      'textbook',
      'assignment',
      'transcript',
      'glossary',
      'regulation',
      'department',
    ].map((value) => ({ value, label: label(value) })),
    { value: 'recording', label: t('recording') },
  ];
  return (
    <Stack>
      {contextControl}
      <FileInput
        label={t('upload')}
        browseLabel={t('chooseFile')}
        emptyLabel={t('noFileSelected')}
        fileName={file.name}
        onChange={(value) => {
          void load(value);
        }}
      />
      <Text size="sm" tone="muted">
        {t('fileHint')}
      </Text>
      <TextInput label={t('title')} value={title} onChange={setTitle} required />
      <Select label={t('kind')} value={kind} onChange={setKind} options={options} />
      <Textarea label={t('body')} value={body} onChange={changeBody} />
      <Disclosure title={t('details')}>
        <TextInput label={t('topic')} value={topic} onChange={setTopic} />
        <Select
          label={t('originalLanguage')}
          value={language}
          onChange={changeLanguage}
          options={languageOptions(['RU', 'EN', 'FR', 'CN'])}
        />
        <Checkbox
          label={t('studentAccess')}
          checked={studentAllowed}
          onChange={setStudentAllowed}
        />
        <Checkbox label={t('aiAccess')} checked={aiAllowed} onChange={setAiAllowed} />
      </Disclosure>
      <MaterialTranslationFields
        originalLanguage={language}
        value={translations}
        onChange={setTranslations}
      />
      {error && (
        <Notice title={t('operationFailed')} tone="danger">
          {error}
        </Notice>
      )}
      <FormActions>
        <Button tone="quiet" onClick={onCancel}>
          {t('cancel')}
        </Button>
        <Button
          loading={busy}
          onClick={() => {
            void save();
          }}
        >
          {t('saveDraft')}
        </Button>
      </FormActions>
    </Stack>
  );
};
