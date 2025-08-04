'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlatformLogos, IntegrationStatus } from './PlatformLogos';
import { Settings, RefreshCw, Link } from 'lucide-react';

interface IntegrationCardProps {
  platform: 'google-ads' | 'meta-ads' | 'tiktok-ads' | 'linkedin-ads' | 'instagram' | 'facebook' | 'linkedin' | 'youtube' | 'twitter' | 'pinterest' | 'google-analytics' | 'google-search-console' | 'bing-ads' | 'google-tag-manager';
  status: 'connected' | 'disconnected' | 'pending';
  lastSync?: string;
  description: string;
  category: 'paid' | 'organic' | 'analytics';
  onConnect: () => void;
  onSync: () => void;
  onConfigure: () => void;
}

const platformNames = {
  'google-ads': 'Google Ads',
  'meta-ads': 'Meta Ads',
  'tiktok-ads': 'TikTok Ads',
  'linkedin-ads': 'LinkedIn Ads',
  'instagram': 'Instagram',
  'facebook': 'Facebook',
  'linkedin': 'LinkedIn',
  'youtube': 'YouTube',
  'twitter': 'Twitter',
  'pinterest': 'Pinterest',
  'google-analytics': 'Google Analytics',
  'google-search-console': 'Google Search Console',
  'bing-ads': 'Bing Ads',
  'google-tag-manager': 'Google Tag Manager'
};

const categoryLabels = {
  paid: 'Anúncios Pagos',
  organic: 'Redes Sociais',
  analytics: 'Analytics e SEO'
};

export function IntegrationCard({
  platform,
  status,
  lastSync,
  description,
  category,
  onConnect,
  onSync,
  onConfigure
}: IntegrationCardProps) {
  const isConnected = status === 'connected';
  const isPending = status === 'pending';

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <PlatformLogos platform={platform} size="md" />
            <div>
              <CardTitle className="text-lg">{platformNames[platform]}</CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                <IntegrationStatus status={status} />
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {categoryLabels[category]}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <CardDescription className="mb-4">
          {description}
        </CardDescription>
        
        {isConnected && lastSync && (
          <div className="text-xs text-gray-500 mb-4">
            Última sincronização: {lastSync}
          </div>
        )}
        
        <div className="flex space-x-2">
          {!isConnected ? (
            <Button 
              onClick={onConnect} 
              className="flex-1"
              disabled={isPending}
            >
              <Link className="w-4 h-4 mr-2" />
              {isPending ? 'Conectando...' : 'Conectar'}
            </Button>
          ) : (
            <>
              <Button 
                variant="outline" 
                onClick={onSync}
                className="flex-1"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Sincronizar
              </Button>
              <Button 
                variant="outline" 
                onClick={onConfigure}
                size="sm"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface IntegrationErrorProps {
  platform: string;
  error: string;
  onRetry?: () => void;
}

export function IntegrationError({ platform, error, onRetry }: IntegrationErrorProps) {
  return (
    <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <h3 className="font-medium text-red-900">Erro na Integração</h3>
          <p className="text-sm text-red-700">{error}</p>
          <p className="text-xs text-red-600 mt-1">Plataforma: {platform}</p>
        </div>
      </div>
      
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Tentar Novamente
        </Button>
      )}
    </div>
  );
} 