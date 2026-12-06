import { appearanceConfig, useAppearance, useLocale } from '@/shared/project';
import { Heading, Text } from '@/shared/ui';

import { KitSection } from './section';
import s from './styles.module.css';

const spacingSteps = [4, 8, 12, 16, 24, 32];

export const Foundations = () => {
  const { t } = useLocale();
  const { theme } = useAppearance();
  const designTokens = appearanceConfig(theme);
  const colors = [
    { key: 'tokenAccent', name: 'accent', value: designTokens.brand[6] },
    { key: 'tokenSurface', name: 'surface', value: designTokens.colors.surface },
    { key: 'tokenText', name: 'text', value: designTokens.colors.text },
    { key: 'tokenPositive', name: 'positive', value: designTokens.colors.positive },
    { key: 'tokenWarning', name: 'warning', value: designTokens.colors.warning },
    { key: 'tokenDanger', name: 'danger', value: designTokens.colors.danger },
  ] as const;
  return (
    <KitSection number={1} title={t('kitFoundations')} description={t('kitFoundationsHint')}>
      <div className={s.palette}>
        {colors.map((color) => (
          <div key={color.name} className={s.colorToken}>
            <div className={[s.swatch, s[`swatch-${color.name}`]].join(' ')} />
            <Text size="sm" strong>
              {t(color.key)}
            </Text>
            <Text size="sm" tone="muted">
              {color.value}
            </Text>
          </div>
        ))}
      </div>
      <div className={s.foundationDetails}>
        <div className={s.stack}>
          <Text size="sm" tone="muted" strong>
            {t('kitTypography')}
          </Text>
          <Heading level={3}>{t('kitTypeExample')}</Heading>
          <Text>{t('kitBodyExample')}</Text>
        </div>
        <div className={s.stack}>
          <Text size="sm" tone="muted" strong>
            {t('kitSpacing')}
          </Text>
          <div className={s.spacingScale}>
            {spacingSteps.map((value) => (
              <div key={value} className={s.spacingToken}>
                <span style={{ blockSize: value }} />
                <Text size="sm" tone="muted">
                  {value}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </div>
    </KitSection>
  );
};
