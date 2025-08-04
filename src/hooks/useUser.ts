import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { supabase } from '@/lib/supabase/client';

interface UserProfile {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at?: string;
  updated_at?: string;
}

export function useUser() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Usar os dados do usuário do Supabase Auth
      const userProfile: UserProfile = {
        id: user.id,
        email: user.email || '',
        name: user.user_metadata?.name || user.user_metadata?.full_name || '',
        avatar_url: user.user_metadata?.avatar_url || '',
        created_at: user.created_at,
        updated_at: user.updated_at || user.created_at
      };

      setProfile(userProfile);
    } catch (err) {
      setError('Erro ao carregar perfil do usuário');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    if (!user) return { error: 'Usuário não autenticado' };

    try {
      // Atualizar os metadados do usuário no Supabase Auth
      const { data, error } = await supabase.auth.updateUser({
        data: {
          name: updates.name,
          avatar_url: updates.avatar_url
        }
      });

      if (error) {
        return { error: error.message };
      } else {
        // Atualizar o perfil local com os novos dados
        if (data.user) {
          const updatedProfile: UserProfile = {
            id: data.user.id,
            email: data.user.email || '',
            name: data.user.user_metadata?.name || data.user.user_metadata?.full_name || '',
            avatar_url: data.user.user_metadata?.avatar_url || '',
            created_at: data.user.created_at,
            updated_at: data.user.updated_at || data.user.created_at
          };
          setProfile(updatedProfile);
        }
        return { data };
      }
    } catch (err) {
      return { error: 'Erro ao atualizar perfil' };
    }
  }, [user]);

  return {
    profile,
    loading,
    error,
    updateProfile,
  };
} 