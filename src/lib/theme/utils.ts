"use server";

import { cookies } from "next/headers";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "./constants";
import { ThemeName } from "./types";

export async function setThemeCookie(theme: ThemeName) {
  const store = await cookies();
  store.set(THEME_STORAGE_KEY, theme);
}

export async function getTheme() {
  const store = await cookies();
  return (store.get(THEME_STORAGE_KEY)?.value as ThemeName) || DEFAULT_THEME;
}
