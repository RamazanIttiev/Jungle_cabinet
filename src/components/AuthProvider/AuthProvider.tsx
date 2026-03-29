'use client';

import type { User } from '@supabase/supabase-js';
import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuthStoreActions } from '@/store/auth';

export function AuthProvider({
  children,
  initialEmail,
}: {
  children: React.ReactNode;
  initialEmail: string | null;
}) {
  const { setUser, setLoading } = useAuthStoreActions();
  const supabase = createClient();

  useEffect(() => {
    if (initialEmail) {
      // Set a partial user to speed up initial render if we have the email from claims
      setUser({ email: initialEmail } as User);
    }
    setLoading(false);
  }, [initialEmail, setUser, setLoading]);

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
