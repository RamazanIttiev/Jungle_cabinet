import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Handling auth callback...');
    const handleAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        navigate('/');
        return;
      }

      const { data: existing } = await supabase
        .from('users')
        .select('*')
        .eq('uuid', session.user.id)
        .single();

      if (!existing) {
        await supabase.from('users').insert({
          uuid: session.user.id,
          email: session.user.email,
          username: crypto.randomUUID().slice(0, 8),
          subscriptionUrl: crypto.randomUUID().slice(0, 8),
        });
      }

      navigate('/profile');
    };

    handleAuth();
  }, [navigate]);

  return <div>Logging you in...</div>;
};
