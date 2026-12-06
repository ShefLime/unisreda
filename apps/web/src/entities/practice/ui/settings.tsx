import { useLocale } from '@/shared/project';
import { Checkbox, Disclosure, Select, TextInput } from '@/shared/ui';
const difficultyOptions = ['basic', 'advanced'];
const answerRevealModes = ['after', 'never'];

interface IProps {
  kind: string;
  taskTemplate: string;
  setTaskTemplate: (value: string) => void;
  difficulty: string;
  minutes: string;
  limit: string;
  reveal: string;
  required: boolean;
  setDifficulty: (value: string) => void;
  setMinutes: (value: string) => void;
  setLimit: (value: string) => void;
  setReveal: (value: string) => void;
  setRequired: (value: boolean) => void;
}
export const PracticeSettings = ({
  kind,
  taskTemplate,
  setTaskTemplate,
  difficulty,
  minutes,
  limit,
  reveal,
  required,
  setDifficulty,
  setMinutes,
  setLimit,
  setReveal,
  setRequired,
}: IProps) => {
  const { t, label } = useLocale();
  return (
    <Disclosure title={t('details')}>
      {kind === 'task' && (
        <Select
          label={t('taskTemplate')}
          value={taskTemplate}
          onChange={setTaskTemplate}
          options={[
            { value: '', label: t('customTask') },
            { value: 'derivative', label: t('derivativeTemplate') },
          ]}
        />
      )}
      <Select
        label={t('difficulty')}
        value={difficulty}
        onChange={setDifficulty}
        options={difficultyOptions.map((value) => ({ value, label: label(value) }))}
      />
      <TextInput label={t('minutes')} type="number" value={minutes} onChange={setMinutes} />
      <TextInput label={t('attemptLimit')} type="number" value={limit} onChange={setLimit} />
      <Select
        label={t('showAnswers')}
        value={reveal}
        onChange={setReveal}
        options={answerRevealModes.map((value) => ({ value, label: label(value) }))}
      />
      <Checkbox label={t('mandatory')} checked={required} onChange={setRequired} />
    </Disclosure>
  );
};
