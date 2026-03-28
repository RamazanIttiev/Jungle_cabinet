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
      shouldCreateUser: false,
    },
  });

  if (error) {
    console.log(`Login error: ${error}`);
    redirect('/account/login?message=Could not authenticate user');
  }

  revalidatePath('/', 'layout');
  redirect(`/account/login/confirm?email=${email}&message=Enter OTP`);
}
