'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { IntegrationCard } from '@/components/settings/IntegrationCard';
import { OAuthStatus } from '@/components/settings/OAuthStatus';

import { useWorkspace } from '@/contexts/WorkspaceContext';
import { IntegrationService } from '@/lib/integrations/integrationService';
import { PlatformType } from '@/lib/integrations/types';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { activeWorkspace, workspaces, loading: contextLoading } = useWorkspace();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState<string | null>(null);
  const [integrations, setIntegrations] = useState<any[]>([]);
  const [integrationsLoading, setIntegrationsLoading] = useState(true);

  // Função para buscar integrações
  const fetchIntegrations = async () => {
    if (!activeWorkspace) return;
    
    try {
      setIntegrationsLoading(true);
      const result = await IntegrationService.getIntegrations(activeWorkspace.id);
      if (result.success && result.data) {
        setIntegrations(result.data);
      }
    } catch (error) {
      console.error('Erro ao buscar integrações:', error);
    } finally {
      setIntegrationsLoading(false);
    }
  };

  // Buscar integrações quando o workspace ativo mudar
  useEffect(() => {
    fetchIntegrations();
  }, [activeWorkspace]);

  // Verificar mensagens de URL (sucesso/erro do OAuth)
  useEffect(() => {
    const success = searchParams.get('success');
    const error = searchParams.get('error');
    const platform = searchParams.get('platform');
    const message = searchParams.get('message');

    if (success === 'connected' && platform) {
      toast.success(`${platform} conectado com sucesso!`);
      // Recarregar integrações após conexão bem-sucedida
      fetchIntegrations();
    } else if (error && platform) {
      toast.error(`Erro ao conectar ${platform}: ${message || 'Erro desconhecido'}`);
    }
  }, [searchParams]);



  const handleConnect = async (platform: PlatformType) => {
    if (!activeWorkspace) {
      toast.error('Selecione um cliente primeiro');
      return;
    }

    setLoading(platform);
    
    try {
      // Criar integração primeiro
      const integrationResult = await IntegrationService.createIntegration(
        activeWorkspace.id,
        platform
      );

      if (!integrationResult.success) {
        throw new Error(integrationResult.error);
      }

      // Gerar URL OAuth
      const oauthUrl = IntegrationService.getOAuthUrl(
        platform,
        activeWorkspace.id,
        window.location.href
      );

      // Redirecionar para OAuth
      window.location.href = oauthUrl;

    } catch (error: any) {
      console.error(`Erro ao conectar ${platform}:`, error);
      toast.error(`Erro ao conectar ${platform}: ${error.message}`);
    } finally {
      setLoading(null);
    }
  };

  const handleSync = async (platform: PlatformType) => {
    if (!activeWorkspace) {
      toast.error('Selecione um cliente primeiro');
      return;
    }

    setLoading(platform);
    
    try {
      const result = await IntegrationService.syncPlatformData(
        activeWorkspace.id,
        platform
      );

      if (result.success) {
        toast.success(`Dados de ${platform} sincronizados com sucesso!`);
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      console.error(`Erro ao sincronizar ${platform}:`, error);
      toast.error(`Erro ao sincronizar ${platform}: ${error.message}`);
    } finally {
      setLoading(null);
    }
  };

  const handleConfigure = async (platform: PlatformType) => {
    // Implementar configurações específicas da plataforma
    toast.info(`Configurações de ${platform} em desenvolvimento`);
  };

  // Função para obter o status de uma integração
  const getIntegrationStatus = (platform: PlatformType) => {
    const integration = integrations.find(i => i.platform === platform);
    return integration?.status || 'disconnected';
  };

  // Função para obter a última sincronização
  const getLastSync = (platform: PlatformType) => {
    const integration = integrations.find(i => i.platform === platform);
    return integration?.last_sync_at;
  };

  // Verificar se está carregando ou se não há workspace ativo
  if (contextLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!activeWorkspace) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Configurações de Integrações
          </h1>
          <p className="text-gray-600 mt-2">
            Selecione um cliente para configurar suas integrações
          </p>
        </div>
        
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-yellow-600 text-2xl">⚠️</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                  Nenhum Cliente Selecionado
                </h3>
                <p className="text-yellow-700 mb-4">
                  Para configurar integrações, você precisa selecionar um cliente primeiro.
                </p>
                <a 
                  href="/workspaces" 
                  className="inline-flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Ir para Clientes
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cliente Selecionado */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">
                {activeWorkspace.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blue-900">
                Cliente Ativo: {activeWorkspace.name}
              </h2>
              <p className="text-sm text-blue-700">
                Configurando integrações para este cliente
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Configurações de Integrações
        </h1>
        <p className="text-gray-600 mt-2">
          Configure as integrações para {activeWorkspace.name}
        </p>
      </div>

                           {/* Status OAuth */}
        <OAuthStatus />
        


      {/* Anúncios Pagos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Anúncios Pagos</CardTitle>
          <CardDescription>
            Conecte suas contas de anúncios pagos para acompanhar campanhas e métricas
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     <IntegrationCard
             platform="google-ads"
             status={getIntegrationStatus('google-ads')}
             lastSync={getLastSync('google-ads')}
             description="Conecte sua conta do Google Ads para acompanhar campanhas, palavras-chave e conversões"
             category="paid"
             onConnect={() => handleConnect('google-ads')}
             onSync={() => handleSync('google-ads')}
             onConfigure={() => handleConfigure('google-ads')}
           />
          
                     <IntegrationCard
             platform="meta-ads"
             status={getIntegrationStatus('meta-ads')}
             lastSync={getLastSync('meta-ads')}
             description="Integre com Facebook Ads e Instagram Ads para monitorar campanhas sociais"
             category="paid"
             onConnect={() => handleConnect('meta-ads')}
             onSync={() => handleSync('meta-ads')}
             onConfigure={() => handleConfigure('meta-ads')}
           />
          
                     <IntegrationCard
             platform="tiktok-ads"
             status={getIntegrationStatus('tiktok-ads')}
             lastSync={getLastSync('tiktok-ads')}
             description="Conecte sua conta do TikTok Ads para acompanhar campanhas de vídeo"
             category="paid"
             onConnect={() => handleConnect('tiktok-ads')}
             onSync={() => handleSync('tiktok-ads')}
             onConfigure={() => handleConfigure('tiktok-ads')}
           />
          
                     <IntegrationCard
             platform="linkedin-ads"
             status={getIntegrationStatus('linkedin-ads')}
             lastSync={getLastSync('linkedin-ads')}
             description="Integre com LinkedIn Ads para campanhas B2B e profissionais"
             category="paid"
             onConnect={() => handleConnect('linkedin-ads')}
             onSync={() => handleSync('linkedin-ads')}
             onConfigure={() => handleConfigure('linkedin-ads')}
           />
           
           <IntegrationCard
             platform="bing-ads"
             status={getIntegrationStatus('bing-ads')}
             lastSync={getLastSync('bing-ads')}
             description="Conecte com Bing Ads para campanhas de busca alternativas"
             category="paid"
             onConnect={() => handleConnect('bing-ads')}
             onSync={() => handleSync('bing-ads')}
             onConfigure={() => handleConfigure('bing-ads')}
           />
        </CardContent>
      </Card>

      {/* Redes Sociais */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Redes Sociais</CardTitle>
          <CardDescription>
            Conecte suas redes sociais para acompanhar engajamento e crescimento orgânico
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     <IntegrationCard
             platform="instagram"
             status={getIntegrationStatus('instagram')}
             lastSync={getLastSync('instagram')}
             description="Monitore posts, stories, reels e métricas de engajamento do Instagram"
             category="organic"
             onConnect={() => handleConnect('instagram')}
             onSync={() => handleSync('instagram')}
             onConfigure={() => handleConfigure('instagram')}
           />
           
           <IntegrationCard
             platform="facebook"
             status={getIntegrationStatus('facebook')}
             lastSync={getLastSync('facebook')}
             description="Acompanhe páginas, grupos e métricas de engajamento do Facebook"
             category="organic"
             onConnect={() => handleConnect('facebook')}
             onSync={() => handleSync('facebook')}
             onConfigure={() => handleConfigure('facebook')}
           />
          
                     <IntegrationCard
             platform="linkedin"
             status={getIntegrationStatus('linkedin')}
             lastSync={getLastSync('linkedin')}
             description="Monitore posts, artigos e conexões profissionais no LinkedIn"
             category="organic"
             onConnect={() => handleConnect('linkedin')}
             onSync={() => handleSync('linkedin')}
             onConfigure={() => handleConfigure('linkedin')}
           />
           
           <IntegrationCard
             platform="youtube"
             status={getIntegrationStatus('youtube')}
             lastSync={getLastSync('youtube')}
             description="Acompanhe vídeos, visualizações e inscritos do YouTube"
             category="organic"
             onConnect={() => handleConnect('youtube')}
             onSync={() => handleSync('youtube')}
             onConfigure={() => handleConfigure('youtube')}
           />
           
           <IntegrationCard
             platform="twitter"
             status={getIntegrationStatus('twitter')}
             lastSync={getLastSync('twitter')}
             description="Monitore tweets, retweets e engajamento no Twitter/X"
             category="organic"
             onConnect={() => handleConnect('twitter')}
             onSync={() => handleSync('twitter')}
             onConfigure={() => handleConfigure('twitter')}
           />
           
           <IntegrationCard
             platform="pinterest"
             status={getIntegrationStatus('pinterest')}
             lastSync={getLastSync('pinterest')}
             description="Acompanhe pins, boards e métricas de engajamento do Pinterest"
             category="organic"
             onConnect={() => handleConnect('pinterest')}
             onSync={() => handleSync('pinterest')}
             onConfigure={() => handleConfigure('pinterest')}
           />
        </CardContent>
      </Card>

      {/* Analytics e SEO */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Analytics e SEO</CardTitle>
          <CardDescription>
            Conecte ferramentas de analytics e SEO para acompanhar performance e otimização
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     <IntegrationCard
             platform="google-analytics"
             status={getIntegrationStatus('google-analytics')}
             lastSync={getLastSync('google-analytics')}
             description="Monitore tráfego, conversões e comportamento dos usuários no site"
             category="analytics"
             onConnect={() => handleConnect('google-analytics')}
             onSync={() => handleSync('google-analytics')}
             onConfigure={() => handleConfigure('google-analytics')}
           />
           
           <IntegrationCard
             platform="google-search-console"
             status={getIntegrationStatus('google-search-console')}
             lastSync={getLastSync('google-search-console')}
             description="Acompanhe posições de busca, cliques e problemas de indexação"
             category="analytics"
             onConnect={() => handleConnect('google-search-console')}
             onSync={() => handleSync('google-search-console')}
             onConfigure={() => handleConfigure('google-search-console')}
           />
           
           <IntegrationCard
             platform="google-tag-manager"
             status={getIntegrationStatus('google-tag-manager')}
             lastSync={getLastSync('google-tag-manager')}
             description="Gerencie tags e pixels de rastreamento de forma centralizada"
             category="analytics"
             onConnect={() => handleConnect('google-tag-manager')}
             onSync={() => handleSync('google-tag-manager')}
             onConfigure={() => handleConfigure('google-tag-manager')}
           />
        </CardContent>
      </Card>
    </div>
  );
} 