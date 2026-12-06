import type { IAssistantEvent } from '../data/types';
import { allowsAssistance } from './policy';
export const assistantActivity = (event: IAssistantEvent): string =>
  event.activityId ?? event.assignmentId;
export const passportSummary = (events: IAssistantEvent[]) => {
  const ordered = [...events].sort((a, b) => a.at.localeCompare(b.at));
  const hints = new Set<string>();
  let violations = 0;
  for (const event of ordered) {
    const action = event.action ?? event.kind;
    const allowed = event.decision ? event.decision === 'allowed' : event.kind !== 'blocked';
    if (!allowed) continue;
    if (!allowsAssistance(event.policy, action)) violations++;
    if (action === 'hint' && event.policy === 'assignment') {
      const key = assistantActivity(event);
      if (hints.has(key)) violations++;
      hints.add(key);
    }
  }
  const successful = events.filter(
    (event) =>
      event.kind !== 'blocked' && (event.decision === undefined || event.decision === 'allowed'),
  );
  const sources = new Set(
    successful.flatMap(
      (event) =>
        event.references?.map((ref) => `${ref.id}/${ref.version}`) ??
        (event.sourceId ? [event.sourceId] : []),
    ),
  );
  return {
    hints: successful.filter((event) => event.kind === 'hint').length,
    sources: sources.size,
    steps: successful.filter((event) => event.kind === 'step').length,
    blocked: events.filter((event) => event.kind === 'blocked' || event.decision === 'blocked')
      .length,
    violations,
  };
};
