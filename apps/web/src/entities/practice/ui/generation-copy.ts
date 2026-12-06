import { useLocale } from '@/shared/project';
import type { IPracticeGenerationRequest } from '../data/generation-types';
export const usePracticeCopy = (): IPracticeGenerationRequest['copy'] => {
  const { t } = useLocale();
  return {
    cloze: t('clozeQuestion'),
    explanation: t('sourceExplanation'),
    cards: t('cards'),
    task: t('task'),
    mistakes: t('mistakes'),
    oral: t('oral'),
    exam: t('exam'),
    caseTitle: t('caseStudy'),
    apply: t('applySource'),
    findError: t('findSourceError'),
    explainAloud: t('explainSourceAloud'),
  };
};
