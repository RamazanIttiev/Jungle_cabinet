import { redirect } from 'next/navigation';
import { getUser } from '@/api/getUser';
import { SubscriptionView } from '@/components/SubscriptionView/SubscriptionView';
import { createClient } from '@/lib/supabase/server';

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();

  if (!claimsData?.claims?.email) {
    return redirect('/account/login');
  }

  const remnaUser = await getUser(claimsData?.claims.email);
  const shortUuid = remnaUser[0]?.shortUuid;

  return <SubscriptionView shortUuid={shortUuid} />;
}
