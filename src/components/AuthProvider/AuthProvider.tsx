'use client';

import { createClient } from '@/lib/supabase/client';
import { useAuthStoreActions } from '@/store/auth';
import type { User } from '@supabase/supabase-js';
import { useEffect } from 'react';

export function AuthProvider({ children, user }: { children: React.ReactNode; user: User | null }) {
  const { setUser, setLoading } = useAuthStoreActions();
  const supabase = createClient();

  useEffect(() => {
    setUser(user);
    setLoading(false);
  }, [user, setUser, setLoading]);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth, setUser, setLoading]);

  return <>{children}</>;
}
