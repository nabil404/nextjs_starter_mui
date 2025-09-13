import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY } from "./constants";

export default getRequestConfig(async () => {
  const store = await cookies();
  const locale = store.get(LOCALE_STORAGE_KEY)?.value || DEFAULT_LOCALE;

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
