"use client";

import { styled } from "@mui/material/styles";
import { Box, IconButton } from "@mui/material";

export const FloatingContainer = styled(Box)(() => ({
  position: "fixed",
  bottom: 16,
  right: 16,
  zIndex: 1000,
}));

export const FloatingButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[2],
  "&:hover": {
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[4],
  },
}));

export const MenuItemContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));
