import { assignmentTitle } from '@/entities/assignment';
import { roomTitle } from '@/entities/room';
import { canAccessPractice } from '@/entities/practice';
import { useEffect, useState } from 'react';
import { navigate, useLocationHash } from '@/shared/lib/navigation';
import { readText } from '@/shared/lib/data';
import { createUiStore } from '@/shared/lib/store';
import { workspaceIdentity, useLocale } from '@/shared/project';
import { readRoute, routePath } from './route';
import type { IPortalData } from './data';
import type { IPortalContext } from './types';
const uiStore = createUiStore({
  notice: '',
  noticeTone: 'positive',
  menu: false,
  collapsed: false,
});
export const usePortalView = (data: IPortalData) => {
  const { t, label, locale } = useLocale();
  const hash = useLocationHash();
  const route = readRoute(hash);
  const ui = uiStore.useValue();
  const [aiOpened, setAiOpened] = useState(false);
  useEffect(() => {
    const close = () => {
      setAiOpened(false);
    };
    globalThis.addEventListener('hashchange', close);
    return () => globalThis.removeEventListener('hashchange', close);
  }, []);
  const studentNav = [
    'home',
    'courses',
    'tutor',
    'practice',
    'assignments',
    'rooms',
    'progress',
    'passport',
  ];
  const teacherNav = [
    'home',
    'courses',
    'lessons',
    'assignments',
    'review',
    'groups',
    'rooms',
    'analytics',
    'knowledge',
  ];
  const nav = route.role === 'teacher' ? teacherNav : studentNav;
  const go = (section: string, itemId = '', courseId = route.courseId) => {
    setAiOpened(false);
    uiStore.set({ ...ui, menu: false });
    const previous = globalThis.location.hash;
    navigate(routePath(route.role, section, courseId, itemId));
    if (globalThis.location.hash !== previous) globalThis.scrollTo({ top: 0, behavior: 'instant' });
  };
  const notify = (notice: string, noticeTone = 'danger') =>
    uiStore.set({ ...uiStore.get(), notice, noticeTone });
  const run = async (action: () => Promise<void>, message = t('saved')) => {
    try {
      await action();
      notify(message, 'positive');
      return true;
    } catch {
      notify(t('operationFailed'));
      return false;
    }
  };
  const identity = workspaceIdentity(route.role);
  const ctx: IPortalContext = { data, identity, ...route, go, run, notify };
  const models = Object.values(data);
  const pending = models.some((model) => model.pending);
  const error = models.find((model) => model.loadError && !model.rows.length);
  const course = data.course.rows.find(
    (row) => row.id === route.courseId && (route.role === 'teacher' || row.published),
  );
  const refresh = () => {
    void Promise.allSettled(models.map((model) => model.refresh()));
  };
  const humanNames: Record<string, string> = {
    'assignment-edit': data.assignment.rows.some((row) => row.id === route.itemId)
      ? 'editAssignment'
      : 'newAssignment',
    'practice-edit': data.practice.rows.some((row) => row.id === route.itemId)
      ? 'editPractice'
      : 'createPractice',
    'practice-run': 'practice',
    'review-work': 'review',
    material: 'materials',
    lesson: 'lessons',
    room: 'rooms',
  };
  const detailTitle =
    route.section === 'assignment'
      ? data.assignment.rows.find(
          (row) => row.id === route.itemId && (route.role === 'teacher' || row.published),
        )?.title
      : route.section === 'practice-run'
        ? data.practice.rows.find(
            (row) => row.id === route.itemId && canAccessPractice(row, route.role, identity.userId),
          )?.title
        : route.section === 'material'
          ? data.material.rows.find(
              (row) =>
                row.id === route.itemId &&
                (route.role === 'teacher' || (row.published && row.studentAllowed !== false)),
            )?.title
          : route.section === 'lesson'
            ? data.lesson.rows.find(
                (row) => row.id === route.itemId && (route.role === 'teacher' || row.published),
              )?.title
            : route.section === 'room'
              ? data.room.rows.find((row) => row.id === route.itemId)?.title
              : route.section === 'review-work'
                ? data.assignment.rows.find(
                    (row) =>
                      row.id ===
                      data.submission.rows.find((work) => work.id === route.itemId)?.assignmentId,
                  )?.title
                : route.section === 'course'
                  ? course?.title
                  : undefined;
  const room =
    route.section === 'room' ? data.room.rows.find((row) => row.id === route.itemId) : undefined;
  const roomName = room ? roomTitle(room, locale) : '';
  const assignment = ['assignment', 'review-work'].includes(route.section)
    ? data.assignment.rows.find(
        (row) =>
          row.id ===
          (route.section === 'assignment'
            ? route.itemId
            : data.submission.rows.find((work) => work.id === route.itemId)?.assignmentId),
      )
    : undefined;
  const reviewStudent =
    route.section === 'review-work'
      ? data.participant.rows.find(
          (person) =>
            person.id === data.submission.rows.find((work) => work.id === route.itemId)?.studentId,
        )
      : undefined;
  const title = assignment
    ? `${assignmentTitle(assignment, locale)}${reviewStudent ? ` · ${readText(reviewStudent.name, locale)}` : ''}`
    : room
      ? roomName === readText(course?.title ?? { ru: '', en: '' }, locale)
        ? t('room')
        : roomName
      : detailTitle
        ? readText(detailTitle, locale)
        : label(humanNames[route.section] ?? route.section);
  const activeSection =
    route.section === 'course'
      ? 'courses'
      : ['assignment', 'assignment-edit'].includes(route.section)
        ? 'assignments'
        : ['practice-run', 'practice-edit'].includes(route.section)
          ? 'practice'
          : route.section === 'review-work'
            ? 'review'
            : route.section === 'room'
              ? 'rooms'
              : route.section === 'material'
                ? route.role === 'teacher'
                  ? 'knowledge'
                  : 'courses'
                : route.section === 'lesson'
                  ? route.role === 'teacher'
                    ? 'lessons'
                    : 'courses'
                  : route.section;
  const showCourseFilter = [
    'courses',
    'lessons',
    'assignments',
    'review',
    'practice',
    'rooms',
    'progress',
    'groups',
    'analytics',
    'knowledge',
    'translations',
  ].includes(route.section);
  useEffect(() => {
    if (!ui.notice) return;
    const timer = globalThis.setTimeout(() => uiStore.set({ ...uiStore.get(), notice: '' }), 4000);

    return () => globalThis.clearTimeout(timer);
  }, [ui.notice]);
  useEffect(() => {
    if (!ui.menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') uiStore.set({ ...uiStore.get(), menu: false });
    };
    globalThis.addEventListener('keydown', close);
    return () => globalThis.removeEventListener('keydown', close);
  }, [ui.menu]);
  const setUi = uiStore.set;
  return {
    t,
    label,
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
  };
};
