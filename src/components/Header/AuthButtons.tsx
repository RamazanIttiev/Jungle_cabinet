'use client';

import { Button, Group } from '@mantine/core';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {useAuthStoreActions, useAuthStoreInfo} from '@/store/auth';

export function AuthButtons() {
  const { user, loading } = useAuthStoreInfo();
  const {setUser} = useAuthStoreActions()
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  if (loading) {
    return null; // Provide a skeleton or empty space
  }

  const handleLogin = () => {
    router.push('/account/login');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/account/login');
  };

  if (user && pathname.includes('profile') ) {
    return (
      <Group gap='xs'>
        <Button variant='outline' color='red' onClick={handleLogout}>
          Logout
        </Button>
      </Group>
    );
  }

  if (pathname === '/account/login') return null;

  return (
    <Button variant='filled' color='cyan' onClick={handleLogin}>
      Log In
    </Button>
  );
}
