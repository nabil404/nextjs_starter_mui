"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  LanguageContextType,
  LanguageProviderProps,
  LocaleShortnames,
} from "./types";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY } from "./constants";
import { setLangCookie } from "./utils";

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
  defaultLocale = DEFAULT_LOCALE,
}) => {
  const [language, setLanguage] = useState<LocaleShortnames>(defaultLocale);
  const isHydrated = useRef(false);

  // Load locale from localStorage on mount
  useEffect(() => {
    // Check if we're on the client side
    if (typeof window !== "undefined") {
      const savedLocale = localStorage.getItem(
        LOCALE_STORAGE_KEY
      ) as LocaleShortnames;
      if (savedLocale) {
        setLangCookie(savedLocale).then(() => setLocale(savedLocale));
      }
      isHydrated.current = true;
    }
  }, []);

  // Save locale to localStorage when it changes
  useEffect(() => {
    if (isHydrated.current && typeof window !== "undefined") {
      setLangCookie(language).then(() =>
        localStorage.setItem(LOCALE_STORAGE_KEY, language)
      );
    }
  }, [language, isHydrated.current]);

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
