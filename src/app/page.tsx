import React from 'react';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { PageContainer } from './styles';

export default function Home() {
  return (
    <PageContainer>
      <ThemeSwitcher />
    </PageContainer>
  );
}
