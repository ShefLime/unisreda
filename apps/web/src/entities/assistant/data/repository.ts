import { createMockCollection } from '@/shared/lib/data';
import seed from './seed.json';
import { isAssistantEvent } from './types';
export const repository = createMockCollection(
  'unisreda.portal.v1.assistant',
  seed.filter(isAssistantEvent),
  isAssistantEvent,
);
