'use server';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function confirm(formData: FormData) {
  const otp = formData.get('otp') as string;
  const email = formData.get('email') as string;

  if (!email || !otp) return;
  const supabase = await createClient();

  const { error } = await supabase.auth.verifyOtp({
    email: email,
    token: otp,
    type: 'email',
  });

  if (error) {
    console.log(`OTP verification error: ${error}`);
    redirect('/account/login/confirm?message=The code is incorrect. Please try again.');
  } else {
    redirect('/account/profile/subscription');
  }
}

export async function resend(email: string) {
  if (!email) return;

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
    },
  });

  if (error) {
    console.log(`OTP resend error: ${error}`);
    redirect(
      `/account/login/confirm?email=${email}&message=Could not resend code. Please try again.`,
    );
  } else {
    redirect(`/account/login/confirm?email=${email}&message=A new code has been sent.`);
  }
}
