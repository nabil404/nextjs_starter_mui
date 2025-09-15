"use server";

import { cookies } from "next/headers";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme/constants";
import { ThemeName } from "@/lib/theme/types";

export async function setThemeCookie(theme: ThemeName) {
  const store = await cookies();
  store.set(THEME_STORAGE_KEY, theme);
}

export async function getTheme() {
  const store = await cookies();
  return (store.get(THEME_STORAGE_KEY)?.value as ThemeName) || DEFAULT_THEME;
}
