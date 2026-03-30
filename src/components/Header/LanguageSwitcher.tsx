'use client';

import { ActionIcon, Menu, UnstyledButton } from '@mantine/core';
import { useLocale } from 'next-intl';
import { setLocale } from '@/core/i18n/locale';
import { useSubscriptionConfigStoreActions } from '@/store/subscriptionConfig';
import type { TSubscriptionPageLanguageCode } from '@remnawave/subscription-page-types';

export function LanguageSwitcher() {
  const locale = useLocale();
  const { setLanguage } = useSubscriptionConfigStoreActions();

  const handleLanguageChange = async (newLocale: string) => {
    await setLocale(newLocale);
    setLanguage(newLocale as TSubscriptionPageLanguageCode);
  };

  return (
    <Menu shadow='md' width={100}>
      <Menu.Target>
        <UnstyledButton style={{ textTransform: 'uppercase', fontWeight: 600, fontSize: '14px' }}>
          {locale}
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item onClick={() => handleLanguageChange('ru')}>Русский</Menu.Item>
        <Menu.Item onClick={() => handleLanguageChange('en')}>English</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
