import { redirect } from 'next/navigation';
import { createUser, getUser } from '@/api/user.server';
import { SubscriptionView } from '@/components/SubscriptionView/SubscriptionView';
import { createClient } from '@/lib/supabase/server';

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims?.email) {
    return redirect('/account/login');
  }

  const email = claimsData.claims.email;
  const existingUsers = await getUser(email);

  let user = null;

  if (existingUsers && existingUsers.length > 0) {
    user = existingUsers[0];
  } else {
    user = await createUser(email);
  }

  if (!user?.shortUuid) {
    return redirect('/account/login?message=Failed to retrieve or create user profile.');
  }

  return <SubscriptionView shortUuid={user.shortUuid} />;
}
