import { navigationIds } from './navigation-ids';
import { PortalBreadcrumbs } from './breadcrumbs';
import { courseSection } from './course-navigation';
import { PortalNavigation } from './navigation';
import { PortalMenuToggle } from './menu-toggle';
import { PortalNotice } from './portal-notice';
import { useState } from 'react';
import { useMediaQuery } from '@/shared/lib/browser';
import { LearningActivityTracker } from './learning-activity';
import { PortalSession } from './session';
import { usePortalView } from './use-portal-view';

import { useLocationHash } from '@/shared/lib/navigation';
import { readText } from '@/shared/lib/data';

import {
  Button,
  Dialog,
  Heading,
  Icon,
  Notice,
  Select,
  Skeleton,
  SkipToContent,
} from '@/shared/ui';
import { PortalData } from './data';
import type { IPortalData } from './data';
import { PortalOutlet } from './outlet';
import { StudentAssistant, TeacherAssistant } from './assistants';
import { readRoute } from './route';

import s from './styles.module.css';

const PortalView = ({ data }: { data: IPortalData }) => {
  const mobile = useMediaQuery('(max-width: 760px)');
  const {
    t,
    locale,
    route,
    ui,
    nav,
    go,
    title,
    course,
    activeSection,
    showCourseFilter,
    pending,
    error,
    refresh,
    ctx,
    aiOpened,
    setAiOpened,
    setUi,
  } = usePortalView(data);
  const [assistantVersion, setAssistantVersion] = useState(0);
  const filter = showCourseFilter && (
    <div className={s.courseFilter}>
      <Select
        label={t('course')}
        value={route.courseId || 'all'}
        onChange={(value) =>
          go(
            route.section,
            route.section === 'course' ? 'overview' : '',
            value === 'all' ? '' : value,
          )
        }
        options={[
          { value: 'all', label: t('all') },
          ...data.course.rows
            .filter((row) => route.role === 'teacher' || row.published)
            .map((row) => ({ value: row.id, label: readText(row.title, locale) })),
        ]}
      />
    </div>
  );
  const screenCtx = { ...ctx, filter };
  const localToolbar = [
    'courses',
    'lessons',
    'knowledge',
    'materials',
    'assignments',
    'practice',
    'rooms',
    'groups',
    'analytics',
    'progress',
    'review',
  ].includes(route.section);
  const heading =
    course && route.section === 'course' ? t('courseHeading').replace('{course}', title) : title;
  const compactHeading = Boolean(
    course && route.section !== 'course' && courseSection(route.section, route.itemId),
  );
  return (
    <div className={s.shell} data-collapsed={ui.collapsed}>
      <SkipToContent label={t('skipToContent')} targetId="portal-main" />
      <div className={s.body}>
        <PortalNavigation
          items={nav}
          ctx={ctx}
          current={activeSection}
          opened={ui.menu}
          hidden={ui.collapsed}
          onHide={() => {
            setUi({ ...ui, collapsed: true });
            requestAnimationFrame(() => document.getElementById(navigationIds.trigger)?.focus());
          }}
          onClose={() => setUi({ ...ui, menu: false })}
          onNavigate={(value) => go(value, '', '')}
          onAssistant={() => {
            setAssistantVersion((value) => value + 1);
            setAiOpened(true);
          }}
        />
        <main id="portal-main" tabIndex={-1} className={s.main}>
          <PortalMenuToggle
            opened={ui.menu}
            collapsed={ui.collapsed}
            onChange={(value) => setUi({ ...ui, ...value })}
          />
          <div className={s.pageHeading}>
            <div>
              <PortalBreadcrumbs ctx={ctx} title={compactHeading ? heading : undefined} />
              {!compactHeading && (
                <Heading
                  size="md"
                  className={route.section === 'passport' ? s.aiHeading : undefined}
                >
                  {route.section === 'passport' && <Icon name="sparkles" />}
                  {heading}
                </Heading>
              )}
            </div>
          </div>
          {!localToolbar && filter}
          {pending ? (
            <Skeleton label={t('loadingLabel')} />
          ) : error ? (
            <Notice title={t('operationFailed')} tone="danger">
              <Button tone="secondary" onClick={refresh}>
                {t('retry')}
              </Button>
            </Notice>
          ) : (
            <>
              <LearningActivityTracker ctx={ctx} />
              <PortalOutlet
                key={`${route.role}/${route.section}/${route.courseId}/${route.itemId}`}
                ctx={screenCtx}
                section={route.section}
              />
            </>
          )}
        </main>
      </div>
      {ui.notice && (
        <PortalNotice
          message={ui.notice}
          tone={ui.noticeTone}
          onClose={() => setUi({ ...ui, notice: '' })}
        />
      )}
      <Dialog
        opened={aiOpened}
        title={t(route.role === 'teacher' ? 'teacherAI' : 'courseAI')}
        size={route.role === 'student' ? 'wide' : 'default'}
        onClose={() => setAiOpened(false)}
        onAfterClose={() => {
          if (mobile)
            document.getElementById(navigationIds.trigger)?.focus({ preventScroll: true });
        }}
        closeLabel={t('close')}
      >
        {route.role === 'teacher' ? (
          <TeacherAssistant key={assistantVersion} ctx={ctx} onClose={() => setAiOpened(false)} />
        ) : route.role === 'student' ? (
          <StudentAssistant key={assistantVersion} ctx={ctx} />
        ) : null}
      </Dialog>
    </div>
  );
};
export const PortalPage = () => {
  const route = readRoute(useLocationHash());
  return (
    <PortalSession role={route.role}>
      <PortalData key={route.role} role={route.role}>
        {(data) => <PortalView data={data} />}
      </PortalData>
    </PortalSession>
  );
};
