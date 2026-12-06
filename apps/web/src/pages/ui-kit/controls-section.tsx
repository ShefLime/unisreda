import { useState } from 'react';

import { useLocale } from '@/shared/project';
import {
  Button,
  Checkbox,
  Dialog,
  IconButton,
  Notice,
  Select,
  Text,
  Textarea,
  TextInput,
} from '@/shared/ui';

import { KitSection } from './section';
import s from './styles.module.css';

export const ActionExamples = () => {
  const { t } = useLocale();
  const [dialogOpened, setDialogOpened] = useState(false);
  const openDialog = () => setDialogOpened(true);
  return (
    <KitSection number={2} title={t('kitButtons')} description={t('kitButtonsHint')}>
      <div className={s.buttonExamples}>
        <Button leadingIcon="plus" onClick={openDialog}>
          {t('buttonPrimary')}
        </Button>
        <Button tone="secondary" onClick={openDialog}>
          {t('buttonSecondary')}
        </Button>
        <Button tone="quiet" trailingIcon="arrow" onClick={openDialog}>
          {t('buttonQuiet')}
        </Button>
        <Button tone="danger" onClick={openDialog}>
          {t('buttonDanger')}
        </Button>
        <Button disabled>{t('buttonDisabled')}</Button>
        <Button loading>{t('buttonLoading')}</Button>
        <IconButton icon="info" label={t('kitHelp')} onClick={openDialog} />
      </div>
      <Dialog
        opened={dialogOpened}
        onClose={() => setDialogOpened(false)}
        title={t('dialogTitle')}
        closeLabel={t('dialogClose')}
      >
        <div className={s.stack}>
          <Text>{t('dialogDescription')}</Text>
          <Button onClick={() => setDialogOpened(false)}>{t('dialogDone')}</Button>
        </div>
      </Dialog>
    </KitSection>
  );
};

export const FormExamples = () => {
  const { t } = useLocale();
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [semester, setSemester] = useState('fall');
  const [checked, setChecked] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && !title.trim() ? t('fieldRequiredError') : undefined;
  const options = [
    { value: 'fall', label: t('fieldSemesterFall') },
    { value: 'spring', label: t('fieldSemesterSpring') },
  ];
  return (
    <KitSection number={3} title={t('kitFields')} description={t('kitFieldsHint')}>
      <div className={s.stack}>
        <TextInput
          label={t('fieldCourseName')}
          value={title}
          onChange={setTitle}
          required
          placeholder={t('fieldCoursePlaceholder')}
          description={t('fieldDescription')}
          {...(error ? { error } : {})}
        />
        <div className={s.formRow}>
          <Select
            label={t('fieldSemester')}
            value={semester}
            options={options}
            onChange={setSemester}
          />
          <TextInput label={t('fieldDisabled')} value="COURSE-2026" onChange={setTitle} disabled />
        </div>
        <Textarea
          label={t('fieldComment')}
          value={comment}
          onChange={setComment}
          placeholder={t('fieldCommentPlaceholder')}
        />
        <Checkbox label={t('fieldCheckbox')} checked={checked} onChange={setChecked} />
        <Button tone="secondary" onClick={() => setSubmitted(true)}>
          {t('validateFields')}
        </Button>
        {submitted && !error && (
          <Notice title={t('fieldsValid')} tone="positive">
            {t('fieldsValidDescription')}
          </Notice>
        )}
      </div>
    </KitSection>
  );
};
