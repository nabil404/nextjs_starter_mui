"use client";

import React from "react";
import { Menu, MenuItem, Tooltip } from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import { FloatingButton, FloatingContainer, MenuItemContainer } from "./styles";
import { LOCALE_LABELS } from "./constants";
import { LocaleShortnames } from "@/lib/i18n/types";
import { useLanguage } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { locale: language, setLocale } = useLanguage();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLocaleSelect = (locale: LocaleShortnames) => {
    setLocale(locale);
    handleClose();
  };

  return (
    <>
      <FloatingContainer>
        <Tooltip title="Choose language">
          <FloatingButton onClick={handleClick}>
            <LanguageIcon />
          </FloatingButton>
        </Tooltip>
      </FloatingContainer>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        {Object.entries(LOCALE_LABELS).map(([locale, label]) => (
          <MenuItem
            key={locale}
            onClick={() => handleLocaleSelect(locale as LocaleShortnames)}
            selected={locale === language}
            dense
          >
            <MenuItemContainer>{label}</MenuItemContainer>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
