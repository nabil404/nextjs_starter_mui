"use server";

import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY } from "./constants";
import { LocaleShortnames } from "./types";

export async function setLangCookie(locale: LocaleShortnames) {
  const store = await cookies();
  store.set(LOCALE_STORAGE_KEY, locale);
}

export async function getLang() {
  const store = await cookies();
  return (
    (store.get(LOCALE_STORAGE_KEY)?.value as LocaleShortnames) || DEFAULT_LOCALE
  );
}
