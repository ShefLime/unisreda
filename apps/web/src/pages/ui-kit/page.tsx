import { useState } from 'react';

import { CourseGallery } from '@/entities/course';
import { AppearanceToggle, LanguageToggle, useLocale } from '@/shared/project';
import { Badge, Dialog, Heading, Icon, IconButton, Link, Tabs, Text } from '@/shared/ui';

import { ActionExamples, FormExamples } from './controls-section';
import { ContentStates, FeedbackExamples, StatusExamples } from './feedback-section';
import { Foundations } from './foundations';
import s from './styles.module.css';

export const UiKitPage = () => {
  const { t } = useLocale();
  const [view, setView] = useState('components');
  const [helpOpened, setHelpOpened] = useState(false);
  const items = [
    {
      value: 'components',
      label: t('kitComponents'),
      content: (
        <div className={s.sections}>
          <Foundations />
          <div className={s.twoColumns}>
            <div className={s.stack}>
              <ActionExamples />
              <StatusExamples />
              <FeedbackExamples />
            </div>
            <div className={s.stack}>
              <FormExamples />
              <ContentStates />
            </div>
          </div>
        </div>
      ),
    },
    { value: 'workspace', label: t('kitWorkspace'), content: <CourseGallery /> },
  ];
  return (
    <div className={s.page}>
      <header className={s.topbar}>
        <div className={s.topbarInner}>
          <Link href="/" variant="brand" ariaLabel={t('brandName')}>
            <span className={s.brandMark}>
              <Icon name="book" size={23} />
            </span>
            <span className={s.brandName}>{t('brandName')}</span>
          </Link>
          <div className={s.headerActions}>
            <AppearanceToggle />
            <span className={s.headerLabel}>
              <Text tone="muted" size="sm">
                {t('kitLabel')}
              </Text>
            </span>
            <LanguageToggle />
            <IconButton icon="info" label={t('kitHelp')} onClick={() => setHelpOpened(true)} />
          </div>
        </div>
      </header>
      <main className={s.main}>
        <div className={s.intro}>
          <div className={s.stack}>
            <Badge tone="accent">{t('kitVersion')}</Badge>
            <Heading>{t('kitTitle')}</Heading>
            <Text tone="muted" size="lg">
              {t('kitDescription')}
            </Text>
          </div>
          <span className={s.introArt} aria-hidden="true">
            <Icon name="layers" size={68} />
          </span>
        </div>
        <Tabs value={view} onChange={setView} items={items} label={t('kitNavigation')} />
        <footer className={s.footer}>
          <Text tone="muted" size="sm">
            {t('kitFooter')}
          </Text>
          <Link href="/">{t('kitBack')}</Link>
        </footer>
      </main>
      <Dialog
        opened={helpOpened}
        onClose={() => setHelpOpened(false)}
        title={t('kitHelp')}
        closeLabel={t('dialogClose')}
      >
        <Text>{t('kitHelpDescription')}</Text>
      </Dialog>
    </div>
  );
};
