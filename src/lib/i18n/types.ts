import { ReactNode } from "react";
import { ThemeName } from "../theme";

export type LocaleShortnames = "en" | "de" | "es" | "fr";

export interface LanguageContextType {
  locale: LocaleShortnames;
  setLocale: (locale: LocaleShortnames) => void;
}

export interface LanguageProviderProps {
  children: ReactNode;
  defaultLocale?: LocaleShortnames;
}
