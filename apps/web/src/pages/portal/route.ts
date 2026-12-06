import type { TRole } from './types';
export const readRoute = (
  hash: string,
): { role: TRole; section: string; courseId: string; itemId: string } => {
  let parts: string[] = [];
  try {
    parts = hash.replace(/^#\/?/u, '').split('/').map(decodeURIComponent);
  } catch {
    parts = [];
  }
  if (parts[0] === 'admin') return { role: 'student', section: 'home', courseId: '', itemId: '' };
  const role = parts[0] === 'teacher' ? 'teacher' : 'student';
  return {
    role,
    section: parts[1] || 'home',
    courseId: parts[2] && parts[2] !== 'all' ? parts[2] : '',
    itemId: parts[3] || '',
  };
};
export const routePath = (role: string, section: string, courseId = '', itemId = ''): string =>
  '/' + [role, section, courseId || 'all', itemId].map(encodeURIComponent).join('/');
