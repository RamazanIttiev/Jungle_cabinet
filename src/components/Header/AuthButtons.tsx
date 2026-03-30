'use client';

import { Button, Group } from '@mantine/core';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { signOut } from '@/app/account/login/actions';
import { useAuthStoreInfo } from '@/store/auth';

export function AuthButtons() {
  const { user, loading } = useAuthStoreInfo();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations();

  if (loading) {
    return null; // Provide a skeleton or empty space
  }

  const handleLogin = () => {
    router.push('/account/login');
  };

  const handleLogout = async () => {
    await signOut();
  };

  if (user) {
    return (
      <Group gap='xs'>
        <Button variant='outline' color='red' onClick={handleLogout}>
          {t('header.logout')}
        </Button>
      </Group>
    );
  }

  if (pathname.includes('login')) return null;

  return (
    <Button variant='filled' onClick={handleLogin}>
      {t('header.login')}
    </Button>
  );
}
