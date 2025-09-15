import React from "react";
import {
  Brightness6 as BrightnessIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Water as OceanIcon,
  WbTwilight as SunsetIcon,
  Park as ForestIcon,
} from "@mui/icons-material";
import { ThemeName } from "@/lib/theme";

export const THEME_ICONS: Record<ThemeName, React.ReactElement> = {
  system: <BrightnessIcon />,
  light: <LightModeIcon />,
  dark: <DarkModeIcon />,
  ocean: <OceanIcon />,
  sunset: <SunsetIcon />,
  forest: <ForestIcon />,
};

export const THEME_LABELS: Record<ThemeName, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
  ocean: "Ocean",
  sunset: "Sunset",
  forest: "Forest",
};
