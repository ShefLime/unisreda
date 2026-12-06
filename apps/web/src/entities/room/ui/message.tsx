import { useLocale } from '@/shared/project';
import { IconButton, LanguagePicker, MessageRow, Text } from '@/shared/ui';
import { messageParts, messageTranslation } from '../model/message-translation';
import s from './styles.module.css';
import { RoomTranslatedText } from './translated-text';
export const RoomMessage = ({
  message,
  author,
  language,
  target,
  bulk,
  onTargetChange,
}: {
  message: string;
  author: string;
  language: string;
  target: string;
  bulk: boolean;
  onTargetChange: (value: string) => void;
}) => {
  const { t } = useLocale();
  const original = messageParts(message, t('participant'));
  const translation = messageTranslation(message);
  const source = translation.source ?? language;
  const options = [
    { value: 'RU', label: t('languageRussian') },
    { value: 'EN', label: t('languageEnglish') },
    { value: 'FR', label: t('languageFrench') },
  ];
  const translated = translation.text(target);
  const targetLabel = options.find((option) => option.value === target)?.label ?? target;
  return (
    <MessageRow
      variant="stream"
      author={original.name}
      own={original.name === author}
      action={
        !bulk && (
          <LanguagePicker
            iconOnly
            icon="translate"
            label={t('translateMessage')}
            value={target}
            options={options.filter((option) => option.value !== source)}
            onChange={onTargetChange}
          />
        )
      }
      translation={
        target && (
          <div className={s.messageTranslation} role="status">
            <div className={s.translationHeading}>
              <Text size="sm" tone="muted">
                {targetLabel}
              </Text>
              {!bulk && (
                <IconButton
                  icon="close"
                  label={t('hideTranslation')}
                  onClick={() => onTargetChange('')}
                />
              )}
            </div>
            {translated ? (
              <RoomTranslatedText text={messageParts(translated, '').body} language={target} />
            ) : (
              <Text>{t('messageTranslationUnavailable')}</Text>
            )}
          </div>
        )
      }
    >
      {original.body}
    </MessageRow>
  );
};
