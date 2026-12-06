import '@mantine/core/styles.layer.css';

import { MantineProvider } from '@mantine/core';
import type { CSSVariablesResolver } from '@mantine/core';

import { createUiTheme } from './theme';
import type { IUiProviderProps } from './types';

export const UiProvider = ({ children, config, colorScheme = 'light' }: IUiProviderProps) => {
  const theme = createUiTheme(config);
  const resolveVariables: CSSVariablesResolver = (resolvedTheme) => ({
    variables: {
      '--ui-font-body': resolvedTheme.fontFamily,
      '--ui-color-on-accent': config.onAccent,
      '--ui-color-accent': config.brand[6],
      '--ui-color-accent-hover': config.brand[7],
      '--ui-color-accent-soft': config.brand[0],
      '--ui-color-assistance': config.colors.assistance ?? config.brand[6],
      '--ui-color-assistance-soft': config.colors.assistanceSoft ?? config.brand[0],
      '--ui-color-navigation-background':
        config.colors.navigationBackground ?? config.colors.surface,
      '--ui-color-navigation-muted': config.colors.navigationMuted ?? config.colors.muted,
      '--ui-color-background': config.colors.background,
      '--ui-color-surface': config.colors.surface,
      '--ui-color-text': config.colors.text,
      '--ui-color-muted': config.colors.muted,
      '--ui-color-border': config.colors.border,
      '--ui-color-control-border': config.colors.controlBorder,
      '--ui-color-positive': config.colors.positive,
      '--ui-color-positive-soft': config.colors.positiveSoft,
      '--ui-color-warning': config.colors.warning,
      '--ui-color-warning-soft': config.colors.warningSoft,
      '--ui-color-danger': config.colors.danger,
      '--ui-color-danger-soft': config.colors.dangerSoft,
      '--ui-radius': config.radius,
    },
    light: {},
    dark: {},
  });
  return (
    <MantineProvider
      theme={theme}
      forceColorScheme={colorScheme}
      cssVariablesResolver={resolveVariables}
    >
      {children}
    </MantineProvider>
  );
};
