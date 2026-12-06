import { useState } from 'react';
import type { ReactNode } from 'react';
import { Slider } from '@mantine/core';
import { readImage, cropImage } from '../lib/files';
import { FileInput } from './file-input';
import { Button } from './button';
import { Text } from './primitives';
import { Row, Stack } from './layout';
import s from './styles.module.css';
const imageTypes = 'image/jpeg,image/png,image/webp';

export const CoverEditor = ({
  value,
  onChange,
  onPendingChange,
  fallback,
  copy,
}: {
  value: string;
  onChange: (value: string) => void;
  onPendingChange: (pending: boolean) => void;
  fallback: ReactNode;
  copy: {
    label: string;
    choose: string;
    hint: string;
    reset: string;
    apply: string;
    cancel: string;
    horizontal: string;
    vertical: string;
    zoom: string;
    error: string;
  };
}) => {
  const [source, setSource] = useState('');
  const [name, setName] = useState('');
  const [x, setX] = useState(50);
  const [y, setY] = useState(50);
  const [zoom, setZoom] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    onPendingChange(true);
    setError(false);
    try {
      setSource(await readImage(file));
      setName(file.name);
      setX(50);
      setY(50);
      setZoom(1);
    } catch {
      setError(true);
      onPendingChange(Boolean(source));
    } finally {
      setBusy(false);
    }
  };
  const apply = async () => {
    setBusy(true);
    try {
      onChange(await cropImage(source, x, y, zoom));
      setSource('');
      setError(false);
      onPendingChange(false);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Stack compact>
      <FileInput
        label={copy.label}
        browseLabel={copy.choose}
        emptyLabel={copy.hint}
        fileName={name}
        disabled={busy}
        accept={imageTypes}
        onChange={(file) => {
          void upload(file);
        }}
      />
      {source ? (
        <>
          <div className={s.coverCrop}>
            <img
              src={source}
              alt={copy.label}
              style={{
                objectPosition: `${x}% ${y}%`,
                transform: `scale(${zoom})`,
                transformOrigin: `${x}% ${y}%`,
              }}
            />
          </div>
          {[
            { label: copy.horizontal, value: x, change: setX, min: 0, max: 100, step: 1 },
            { label: copy.vertical, value: y, change: setY, min: 0, max: 100, step: 1 },
            { label: copy.zoom, value: zoom, change: setZoom, min: 1, max: 2, step: 0.05 },
          ].map((item) => (
            <div key={item.label} className={s.cropControl}>
              <Text as="span" size="sm">
                {item.label}
              </Text>
              <Slider
                thumbLabel={item.label}
                value={item.value}
                onChange={item.change}
                min={item.min}
                max={item.max}
                step={item.step}
                disabled={busy}
              />
            </div>
          ))}
          <Row justify="end">
            <Button
              tone="quiet"
              disabled={busy}
              onClick={() => {
                setSource('');
                onPendingChange(false);
              }}
            >
              {copy.cancel}
            </Button>
            <Button
              loading={busy}
              onClick={() => {
                void apply();
              }}
            >
              {copy.apply}
            </Button>
          </Row>
        </>
      ) : (
        <>
          {value ? (
            <div className={s.coverCrop}>
              <img src={value} alt={copy.label} />
            </div>
          ) : (
            fallback
          )}
          {value && (
            <Button
              tone="quiet"
              onClick={() => {
                onChange('');
                setName('');
              }}
            >
              {copy.reset}
            </Button>
          )}
        </>
      )}
      {error && (
        <div role="alert">
          <Text>{copy.error}</Text>
        </div>
      )}
    </Stack>
  );
};
