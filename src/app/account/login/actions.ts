'use server';

import { revalidatePath } from 'next/cache';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function login(formData: FormData) {
  const supabase = await createClient();

  // type-casting here for convenience
  const email = formData.get('email') as string;

  // Automatically use window.location.origin equivalent for Next SSR (via VERCEL_URL or generic localhost)
  // Usually, NEXT_PUBLIC_SITE_URL or request origin is better, but this handles relative paths nicely by Supabase on Edge if configured well.
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/account/auth/confirm`,
    },
  });

  if (error) {
    console.log(`Login error: ${error}`);
    redirect('/account/login?message=Could not authenticate user');
  }

  revalidatePath('/', 'layout');
  redirect('/account/login?message=Check email to continue sign in process');
}
