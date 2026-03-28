import type { EmailOtpType } from '@supabase/supabase-js';
import { type NextRequest, NextResponse } from 'next/server';

import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  console.log(`searchParams: ${searchParams}`);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type') as EmailOtpType | null;
  const code = searchParams.get('code');
  const next = '/account/profile/subscription';

  // Create redirect link without the secret token
  const redirectTo = request.nextUrl.clone();
  redirectTo.pathname = next;
  redirectTo.searchParams.delete('token_hash');
  redirectTo.searchParams.delete('type');
  redirectTo.searchParams.delete('code');

  if (code || (token_hash && type)) {
    const supabase = await createClient();
    let authError = null;

    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      authError = error;
    } else if (token_hash && type) {
      const { error } = await supabase.auth.verifyOtp({
        type,
        token_hash,
      });
      authError = error;
    }

    if (!authError) {
      redirectTo.searchParams.delete('next');
      return NextResponse.redirect(redirectTo);
    }

    console.error('Auth Confirmation Error:', authError);
  }

  // return the user to an error page with some instructions
  redirectTo.pathname = '/account/error';
  return NextResponse.redirect(redirectTo);
}
