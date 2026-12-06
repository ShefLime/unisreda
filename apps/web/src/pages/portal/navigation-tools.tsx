import { AppearanceToggle, LanguageToggle, useLocale } from '@/shared/project';
import { AssistantButton } from '@/shared/ui';
import type { TRole } from './types';
import s from './styles.module.css';

export const NavigationTools = ({
  role,
  courseId,
  onAssistant,
}: {
  role: TRole;
  courseId: string;
  onAssistant: () => void;
}) => {
  const { t } = useLocale();
  return (
    <div className={s.sidebarTools}>
      {(role === 'teacher' || Boolean(courseId)) && (
        <AssistantButton
          label={t(role === 'teacher' ? 'teacherAI' : 'courseAI')}
          onClick={onAssistant}
        />
      )}
      <AppearanceToggle />
      <LanguageToggle />
    </div>
  );
};
