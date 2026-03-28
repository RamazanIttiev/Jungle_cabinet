'use client';

import { Button, Stack, TextInput } from '@mantine/core';
import type { User } from '@supabase/supabase-js';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export function ProfileForm({
  user,
  profile,
}: {
  user: User;
  profile: { username: string; subscriptionUrl: string } | null;
}) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState<string>(profile?.username || '');
  const [subscriptionUrl, setSubscriptionUrl] = useState<string>(profile?.subscriptionUrl || '');

  useEffect(() => {
    // Supabase error redirects preserve hash fragments (#error=...) in the browser across bounces.
    // This cleanly strips the ugly fragment dynamically on load leaving the path pristine.
    if (window.location.hash && window.location.hash.includes('error=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  async function updateProfile() {
    setLoading(true);

    const updates = {
      uuid: user.id,
      username,
      subscriptionUrl,
    };

    const { error } = await supabase.from('users').upsert(updates);

    if (error) {
      alert('Error updating the profile');
      console.error(error);
    } else {
      alert('Profile updated!');
    }

    setLoading(false);
  }

  async function signOut() {
    await supabase.auth.signOut();
    // Redirecting directly via window.location safely clears all client state
    window.location.href = '/';
  }

  return (
    <Stack gap='md'>
      <TextInput label='Email' value={user.email} disabled />
      <TextInput
        label='Name'
        required
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <TextInput
        label='Subscription URL'
        value={subscriptionUrl}
        onChange={(e) => setSubscriptionUrl(e.target.value)}
      />

      <Button fullWidth onClick={updateProfile} loading={loading} mt='sm'>
        Update Profile
      </Button>

      <Button fullWidth variant='light' color='red' onClick={signOut} disabled={loading}>
        Sign Out
      </Button>
    </Stack>
  );
}
