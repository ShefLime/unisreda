import { createTheme } from '@mantine/core';

import type { IUiConfiguration } from './types';

export const createUiTheme = (config: IUiConfiguration) =>
  createTheme({
    fontFamily: config.fontFamily,
    primaryColor: 'brand',
    primaryShade: 6,
    colors: { brand: config.brand },
    radius: { md: config.radius },
    defaultRadius: 'md',
  });
