'use client';

import { AuthGuard } from '@/components/auth/AuthGuard';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { useState, useEffect } from 'react';

export default function ProfilePage() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Capturar erros não tratados
    const handleError = (event: ErrorEvent) => {
      console.error('Erro capturado:', event.error);
      setError(event.error?.message || 'Erro desconhecido');
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Algo deu errado</h2>
          <p className="text-gray-600 mb-4">Ocorreu um erro ao carregar a página de perfil</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/90"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <AuthGuard>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Meu Perfil</h1>
          <p className="text-gray-600 mt-2">
            Gerencie suas informações pessoais e configurações da conta
          </p>
        </div>

        <ProfileForm />
      </div>
    </AuthGuard>
  );
} 