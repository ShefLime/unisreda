import { createMockCollection } from '@/shared/lib/data';
import { isLearningActivity } from './activity';
import type { ILearningActivity } from './activity';
export const repository = createMockCollection<ILearningActivity>(
  'unisreda.portal.v1.learning-activity',
  [],
  isLearningActivity,
);
