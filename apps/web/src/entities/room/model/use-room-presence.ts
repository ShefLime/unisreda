import { useDataSource } from '@/shared/lib/data';
const seed = Math.random();

export const useRoomPresence = (currentUserId: string) => {
  const source = useDataSource({ domain: 'room', operation: 'list' });
  const statusFor = (id: string): 'online' | 'offline' | 'unknown' => {
    if (source !== 'mock') return 'unknown';
    if (id === currentUserId) return 'online';
    const hash = [...id].reduce((sum, letter) => sum * 31 + letter.charCodeAt(0), 0);
    return Math.abs(Math.sin(hash + seed) * 1000) % 1 > 0.35 ? 'online' : 'offline';
  };
  return { statusFor, current: statusFor(currentUserId) };
};
