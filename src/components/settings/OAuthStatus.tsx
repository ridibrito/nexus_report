'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, AlertCircle, Settings } from 'lucide-react';

interface OAuthConfig {
  platform: string;
  clientId: string;
  clientSecret: string;
  configured: boolean;
}

export function OAuthStatus() {
  const [configs, setConfigs] = useState<OAuthConfig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkOAuthConfigs();
  }, []);

  const checkOAuthConfigs = () => {
    const platforms = [
      'google-ads',
      'meta-ads',
      'google-analytics',
      'tiktok-ads',
      'linkedin-ads',
      'bing-ads',
      'instagram',
      'facebook',
      'linkedin',
      'youtube',
      'twitter',
      'pinterest',
      'google-search-console',
      'google-tag-manager'
    ];

    const configs: OAuthConfig[] = platforms.map(platform => {
      const clientIdKey = `NEXT_PUBLIC_${platform.toUpperCase().replace('-', '_')}_CLIENT_ID`;
      const clientSecretKey = `${platform.toUpperCase().replace('-', '_')}_CLIENT_SECRET`;
      
      const clientId = process.env[clientIdKey] || '';
      const clientSecret = process.env[clientSecretKey] || '';
      
      return {
        platform,
        clientId,
        clientSecret,
        configured: !!(clientId && clientSecret)
      };
    });

    setConfigs(configs);
    setLoading(false);
  };

  const configuredCount = configs.filter(c => c.configured).length;
  const totalCount = configs.length;

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-3 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="w-5 h-5" />
          <span>Status OAuth</span>
        </CardTitle>
        <CardDescription>
          Configurações OAuth das plataformas de integração
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Resumo */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium">Configuração OAuth</div>
              <div className="text-sm text-gray-600">
                {configuredCount} de {totalCount} plataformas configuradas
              </div>
            </div>
            <Badge 
              variant={configuredCount === 0 ? "destructive" : configuredCount === totalCount ? "default" : "secondary"}
              className="ml-2"
            >
              {configuredCount === 0 ? "Nenhuma" : 
               configuredCount === totalCount ? "Todas" : 
               `${configuredCount}/${totalCount}`}
            </Badge>
          </div>

          {/* Lista de plataformas */}
          <div className="space-y-2">
            {configs.map((config) => (
              <div 
                key={config.platform}
                className="flex items-center justify-between p-2 rounded border"
              >
                <div className="flex items-center space-x-2">
                  {config.configured ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600" />
                  )}
                  <span className="text-sm font-medium capitalize">
                    {config.platform.replace('-', ' ')}
                  </span>
                </div>
                <Badge variant={config.configured ? "default" : "secondary"}>
                  {config.configured ? "Configurado" : "Não configurado"}
                </Badge>
              </div>
            ))}
          </div>

          {/* Avisos */}
          {configuredCount === 0 && (
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800">
                  Modo de Desenvolvimento Ativo
                </span>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                Nenhuma plataforma configurada. O sistema funcionará com simulações OAuth.
              </p>
            </div>
          )}

          {configuredCount > 0 && configuredCount < totalCount && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">
                  Configuração Parcial
                </span>
              </div>
              <p className="text-sm text-blue-700 mt-1">
                Algumas plataformas usarão OAuth real, outras funcionarão em modo de desenvolvimento.
              </p>
            </div>
          )}

          {configuredCount === totalCount && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">
                  OAuth Real Ativo
                </span>
              </div>
              <p className="text-sm text-green-700 mt-1">
                Todas as plataformas configuradas. OAuth real ativo para todas as integrações.
              </p>
            </div>
          )}

          {/* Botão de verificação */}
          <Button 
            variant="outline" 
            onClick={checkOAuthConfigs}
            className="w-full"
          >
            Verificar Configurações
          </Button>
        </div>
      </CardContent>
    </Card>
  );
} 