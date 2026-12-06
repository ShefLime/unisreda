import { useState } from 'react';
import { Button } from './button';
import { Textarea } from './controls';
import { Notice } from './primitives';
import { FormActions, Stack } from './layout';
import { PublicationCover } from './publication-cover';
interface ICoverPromptCopy {
  trigger: string;
  prompt: string;
  hint: string;
  demo: string;
  explanation: string;
  preview: string;
  apply: string;
  cancel: string;
}
export const CoverPrompt = ({
  initialPrompt,
  disabled,
  createExample,
  onApply,
  copy,
}: {
  initialPrompt: string;
  disabled: boolean;
  createExample: (prompt: string) => string;
  onApply: (image: string) => void;
  copy: ICoverPromptCopy;
}) => {
  const [opened, setOpened] = useState(false);
  const [prompt, setPrompt] = useState(initialPrompt);
  const [preview, setPreview] = useState('');
  return opened ? (
    <Stack>
      <Notice title={copy.demo}>{copy.explanation}</Notice>
      <Textarea
        label={copy.prompt}
        placeholder={copy.hint}
        value={prompt}
        onChange={(value) => {
          setPrompt(value);
          setPreview('');
        }}
      />
      <Button
        tone="secondary"
        leadingIcon="sparkles"
        disabled={disabled || !prompt.trim()}
        onClick={() => setPreview(createExample(prompt))}
      >
        {copy.preview}
      </Button>
      {preview && <PublicationCover label={copy.demo} mark="" image={preview} />}
      <FormActions>
        <Button
          tone="quiet"
          onClick={() => {
            setPreview('');
            setOpened(false);
          }}
        >
          {copy.cancel}
        </Button>
        <Button
          disabled={disabled || !preview}
          onClick={() => {
            onApply(preview);
            setPreview('');
            setOpened(false);
          }}
        >
          {copy.apply}
        </Button>
      </FormActions>
    </Stack>
  ) : (
    <Button
      tone="secondary"
      leadingIcon="sparkles"
      disabled={disabled}
      onClick={() => setOpened(true)}
    >
      {copy.trigger}
    </Button>
  );
};
