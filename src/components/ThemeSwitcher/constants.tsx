import React from 'react';
import {
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Water as OceanIcon,
  WbTwilight as SunsetIcon,
  Park as ForestIcon,
} from '@mui/icons-material';
import { ThemeName } from '@/lib/theme';

export const THEME_ICONS: Record<ThemeName, React.ReactElement> = {
  light: <LightModeIcon />,
  dark: <DarkModeIcon />,
  ocean: <OceanIcon />,
  sunset: <SunsetIcon />,
  forest: <ForestIcon />,
};

export const THEME_LABELS: Record<ThemeName, string> = {
  light: 'Light',
  dark: 'Dark',
  ocean: 'Ocean',
  sunset: 'Sunset',
  forest: 'Forest',
};
