import type { TRole } from './types';
export const courseSection = (section: string, itemId: string): string => {
  if (section === 'course') return itemId || 'overview';
  const details: Record<string, string> = {
    lesson: 'lessons',
    material: 'materials',
    assignment: 'assignments',
    'assignment-edit': 'assignments',
    'review-work': 'review',
    'practice-run': 'practice',
    'practice-edit': 'practice',
    room: 'rooms',
  };
  return details[section] ?? '';
};
export const courseSections = (role: TRole) =>
  role === 'teacher'
    ? [
        'overview',
        'materials',
        'lessons',
        'practice',
        'assignments',
        'groups',
        'rooms',
        'analytics',
        'policies',
      ]
    : ['overview', 'lessons', 'materials', 'practice', 'assignments', 'rooms', 'progress'];
