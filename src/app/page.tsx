import React from "react";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { getTranslations } from "next-intl/server";
import { PageContainer } from "./styles";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default async function Home() {
  const t = await getTranslations("app");
  return (
    <PageContainer>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      <LanguageSwitcher />
      <ThemeSwitcher />
    </PageContainer>
  );
}
