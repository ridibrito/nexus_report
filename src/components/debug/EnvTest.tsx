'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

interface EnvStatus {
  supabaseUrl: boolean;
  supabaseKey: boolean;
  connection: boolean;
}

export function EnvTest() {
  const [envStatus, setEnvStatus] = useState<EnvStatus>({
    supabaseUrl: false,
    supabaseKey: false,
    connection: false
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkEnvironment();
  }, []);

  const checkEnvironment = async () => {
    setLoading(true);
    
    // Verificar variáveis de ambiente
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    const newStatus: EnvStatus = {
      supabaseUrl: !!supabaseUrl,
      supabaseKey: !!supabaseKey,
      connection: false
    };

    // Testar conexão com Supabase
    if (supabaseUrl && supabaseKey) {
      try {
        const { data, error } = await supabase.auth.getSession();
        newStatus.connection = !error;
      } catch (error) {
        console.error('Erro ao testar conexão:', error);
        newStatus.connection = false;
      }
    }

    setEnvStatus(newStatus);
    setLoading(false);
  };

  if (loading) {
    return (
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Teste de Configuração</CardTitle>
          <CardDescription>
            Verificando configuração do Supabase...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-2">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const allGood = Object.values(envStatus).every(status => status);

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          {allGood ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <AlertCircle className="w-5 h-5 text-yellow-600" />
          )}
          <span>Teste de Configuração</span>
        </CardTitle>
        <CardDescription>
          Verificação das variáveis de ambiente e conexão com Supabase
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center space-x-2">
          {envStatus.supabaseUrl ? (
            <CheckCircle className="w-4 h-4 text-green-600" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600" />
          )}
          <span className="text-sm">
            NEXT_PUBLIC_SUPABASE_URL: {envStatus.supabaseUrl ? 'Configurado' : 'Não configurado'}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {envStatus.supabaseKey ? (
            <CheckCircle className="w-4 h-4 text-green-600" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600" />
          )}
          <span className="text-sm">
            NEXT_PUBLIC_SUPABASE_ANON_KEY: {envStatus.supabaseKey ? 'Configurado' : 'Não configurado'}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          {envStatus.connection ? (
            <CheckCircle className="w-4 h-4 text-green-600" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600" />
          )}
          <span className="text-sm">
            Conexão com Supabase: {envStatus.connection ? 'Conectado' : 'Falha na conexão'}
          </span>
        </div>

        {!allGood && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <p className="text-sm text-yellow-800">
              <strong>Instruções:</strong>
            </p>
            <ul className="text-sm text-yellow-700 mt-1 space-y-1">
              <li>• Crie um arquivo <code>.env.local</code> na raiz do projeto</li>
              <li>• Adicione suas credenciais do Supabase:</li>
              <li>• NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase</li>
              <li>• NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima</li>
              <li>• Reinicie o servidor de desenvolvimento</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
} 