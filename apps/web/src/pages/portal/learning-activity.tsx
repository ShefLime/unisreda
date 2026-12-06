import { useEffect, useRef } from 'react';
import type { ILearningActivity } from '@/entities/learning';
import type { IPortalContext } from './types';
const currentLearningActivity = (
  ctx: IPortalContext,
): Omit<ILearningActivity, 'updatedAt'> | undefined => {
  if (ctx.role !== 'student') return undefined;
  const row = ctx.itemId
    ? ctx.section === 'material'
      ? ctx.data.material.rows.find(
          (row) => row.id === ctx.itemId && row.published && row.studentAllowed !== false,
        )
      : ctx.section === 'lesson'
        ? ctx.data.lesson.rows.find((row) => row.id === ctx.itemId && row.published)
        : ctx.section === 'assignment'
          ? ctx.data.assignment.rows.find((row) => row.id === ctx.itemId && row.published)
          : ctx.section === 'practice-run'
            ? ctx.data.practice.rows.find(
                (row) =>
                  row.id === ctx.itemId && (row.published || row.ownerId === ctx.identity.userId),
              )
            : undefined
    : undefined;
  if (!row) return undefined;
  return {
    id: ctx.identity.userId,
    userId: ctx.identity.userId,
    courseId: row.courseId,
    targetId: row.id,
    kind: ctx.section === 'practice-run' ? 'practice' : ctx.section,
    title: row.title,
  };
};
export const LearningActivityTracker = ({ ctx }: { ctx: IPortalContext }) => {
  const activity = currentLearningActivity(ctx);
  const key = activity ? `${activity.userId}/${activity.kind}/${activity.targetId}` : '';
  const saved = useRef('');
  useEffect(() => {
    if (!activity || saved.current === key) return;
    saved.current = key;
    void ctx.data.learning
      .save({ ...activity, updatedAt: new Date().toISOString() })
      .catch(() => undefined);
  }, [activity, key, ctx.data.learning]);
  return null;
};
