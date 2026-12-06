import { AppearanceToggle, LanguageToggle, useLocale } from '@/shared/project';

import { useMediaQuery, usePageVisible } from '@/shared/lib/browser';
import { Heading, NavigationCard, Grid, Text } from '@/shared/ui';
import { AmbientBackground } from './ambient-background';
import s from './styles.module.css';
export const HomePage = () => {
  const { t } = useLocale();
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const visible = usePageVisible();
  return (
    <main className={s.page}>
      <AmbientBackground paused={reducedMotion || !visible} />
      <header className={s.tools}>
        <AppearanceToggle />
        <LanguageToggle />
      </header>
      <section className={s.greeting}>
        <Heading className={s.title}>{t('brandName')}</Heading>
        <Text strong>{t('mgimoProject')}</Text>
        <Text tone="muted" size="lg">
          {t('welcomeDescription')}
        </Text>
        <div className={s.roles}>
          <Grid columns={2}>
            <NavigationCard
              icon="book"
              href="/portal#/student/home/all/"
              title={t('student')}
              description={t('studentDescription')}
            />
            <NavigationCard
              icon="users"
              href="/portal#/teacher/home/all/"
              title={t('teacher')}
              description={t('teacherDescription')}
            />
          </Grid>
        </div>
      </section>
    </main>
  );
};
