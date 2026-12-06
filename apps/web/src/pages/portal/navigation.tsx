import { navigationIds } from './navigation-ids';
import { Fragment } from 'react';
import { courseSection, courseSections } from './course-navigation';
import type { IPortalContext } from './types';
import { useMediaQuery } from '@/shared/lib/browser';
import { useLocale } from '@/shared/project';
import { Button, NavigationDrawer } from '@/shared/ui';
import { readText } from '@/shared/lib/data';
import s from './styles.module.css';
import { PortalBrand } from './brand';
import { NavigationTools } from './navigation-tools';
export const PortalNavigation = ({
  items,
  ctx,
  current,
  opened,
  onClose,
  onNavigate,
  onAssistant,
  hidden,
  onHide,
}: {
  items: string[];
  ctx: IPortalContext;
  current: string;
  opened: boolean;
  onClose: () => void;
  onNavigate: (value: string) => void;
  onAssistant: () => void;
  hidden: boolean;
  onHide: () => void;
}) => {
  const mobile = useMediaQuery('(max-width: 760px)');
  const { t, label, locale } = useLocale();
  const activeCourseSection = courseSection(ctx.section, ctx.itemId);
  const inCourse = Boolean(ctx.courseId && activeCourseSection);
  const course = ctx.data.course.rows.find((row) => row.id === ctx.courseId);
  const content = (
    <nav id={navigationIds.menu} aria-label={t('menu')} className={s.navigation}>
      {items
        .filter(
          (value) =>
            !inCourse || (!courseSections(ctx.role).includes(value) && value !== 'knowledge'),
        )
        .map((value) => (
          <Fragment key={value}>
            <Button
              tone={current === value && !(value === 'courses' && inCourse) ? 'secondary' : 'quiet'}
              current={current === value && !(value === 'courses' && inCourse)}
              fullWidth
              align="start"
              onClick={() => onNavigate(value)}
            >
              {label(value)}
            </Button>
            {value === 'courses' && inCourse && (
              <section aria-label={t('courseSections')} className={s.courseNavigation}>
                {course && (
                  <Button
                    tone="quiet"
                    fullWidth
                    align="start"
                    onClick={() => {
                      ctx.go('course', 'overview', ctx.courseId);
                      onClose();
                    }}
                  >
                    {readText(course.title, locale)}
                  </Button>
                )}
                <div className={s.courseSections}>
                  {courseSections(ctx.role).map((section) => (
                    <Button
                      key={section}
                      tone={activeCourseSection === section ? 'secondary' : 'quiet'}
                      current={activeCourseSection === section}
                      fullWidth
                      align="start"
                      onClick={() => {
                        ctx.go('course', section, ctx.courseId);
                        onClose();
                      }}
                    >
                      {label(section)}
                    </Button>
                  ))}
                </div>
              </section>
            )}
          </Fragment>
        ))}
    </nav>
  );
  const tools = (
    <NavigationTools
      role={ctx.role}
      courseId={ctx.courseId}
      onAssistant={() => {
        onClose();
        onAssistant();
      }}
    />
  );
  if (!mobile && hidden) return null;
  return mobile ? (
    <NavigationDrawer
      opened={opened}
      onClose={onClose}
      title={<PortalBrand />}
      closeLabel={t('close')}
    >
      {content}
      {tools}
    </NavigationDrawer>
  ) : (
    <aside className={s.sidebar} aria-label={t('menu')}>
      <div className={s.sidebarBrand}>
        <PortalBrand />
      </div>
      {content}
      <div className={s.sidebarFooter}>
        <Button
          id={navigationIds.collapse}
          tone="quiet"
          leadingIcon="chevron-left"
          fullWidth
          onClick={onHide}
        >
          {t('hideMenu')}
        </Button>
        {tools}
      </div>
    </aside>
  );
};
