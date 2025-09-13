"use client";

import React from "react";
import { Menu, MenuItem, Tooltip } from "@mui/material";
import { Palette as PaletteIcon } from "@mui/icons-material";
import { useTheme, ThemeName } from "@/lib/theme";
import { FloatingContainer, FloatingButton, MenuItemContainer } from "./styles";
import { THEME_ICONS, THEME_LABELS } from "./constants";

export const ThemeSwitcher: React.FC = () => {
  const { themeName, setTheme } = useTheme();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleThemeSelect = (theme: ThemeName) => {
    setTheme(theme);
    handleClose();
  };

  return (
    <>
      <FloatingContainer>
        <Tooltip title="Choose theme">
          <FloatingButton onClick={handleClick}>
            <PaletteIcon />
          </FloatingButton>
        </Tooltip>
      </FloatingContainer>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        {Object.entries(THEME_LABELS).map(([theme, label]) => (
          <MenuItem
            key={theme}
            onClick={() => handleThemeSelect(theme as ThemeName)}
            selected={themeName === theme}
            dense
          >
            <MenuItemContainer>
              {THEME_ICONS[theme as ThemeName]}
              {label}
            </MenuItemContainer>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
