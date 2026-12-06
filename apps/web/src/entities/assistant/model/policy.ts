export const allowsAssistance = (policy: string, action: string): boolean => {
  if (
    !['explain', 'example', 'question', 'step', 'hint', 'source', 'answer', 'quiz'].includes(action)
  )
    return false;
  if (!['free', 'study', 'assignment', 'exam'].includes(policy)) return false;
  if (policy === 'exam') return false;
  if (policy === 'free') return true;
  if (action === 'answer') return false;
  if (policy === 'assignment') return ['explain', 'hint', 'step', 'source'].includes(action);
  return true;
};
