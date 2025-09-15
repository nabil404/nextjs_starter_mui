"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  LanguageContextType,
  LanguageProviderProps,
  LocaleShortnames,
} from "./types";
import { DEFAULT_LOCALE } from "./constants";
import { setLangCookie } from "./utils";

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
  defaultLocale = DEFAULT_LOCALE,
}) => {
  const [language, setLanguage] = useState<LocaleShortnames>(defaultLocale);

  useEffect(() => {
    setLangCookie(language).then(() => setLocale(language));
  }, [language]);

  const setLocale = (language: LocaleShortnames) => {
    setLanguage(language);
  };

  const value: LanguageContextType = {
    locale: language,
    setLocale,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
