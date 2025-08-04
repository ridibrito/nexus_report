import { supabase } from '@/lib/supabase/client';
import { 
  Workspace, 
  WorkspaceIntegration, 
  PlatformType, 
  IntegrationStatus,
  ApiResponse,
  OAuthConfig,
  OAuthToken,
  OAuthState
 } from './types';
 
 // =====================================================
 // CONFIGURAÇÕES OAuth DAS PLATAFORMAS
 // =====================================================
 
 // Debug das variáveis de ambiente
 console.log('🔧 Debug Environment Variables:');
 console.log('   NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID:', process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID);
 console.log('   GOOGLE_ADS_CLIENT_SECRET:', process.env.GOOGLE_ADS_CLIENT_SECRET ? '***' : 'undefined');
 console.log('   NEXT_PUBLIC_APP_URL:', process.env.NEXT_PUBLIC_APP_URL);

const OAUTH_CONFIGS: Record<PlatformType, OAuthConfig> = {
  'google-ads': {
    client_id: process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID || '',
    client_secret: process.env.GOOGLE_ADS_CLIENT_SECRET || '',
    redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/google-ads`,
    scope: [
      'https://www.googleapis.com/auth/adwords',
      'https://www.googleapis.com/auth/userinfo.email'
    ],
    auth_url: 'https://accounts.google.com/o/oauth2/v2/auth',
    token_url: 'https://oauth2.googleapis.com/token'
  },
  'meta-ads': {
    client_id: process.env.NEXT_PUBLIC_META_ADS_CLIENT_ID || '',
    client_secret: process.env.META_ADS_CLIENT_SECRET || '',
    redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/meta-ads`,
    scope: [
      'ads_management',
      'ads_read',
      'business_management',
      'pages_read_engagement'
    ],
    auth_url: 'https://www.facebook.com/v18.0/dialog/oauth',
    token_url: 'https://graph.facebook.com/v18.0/oauth/access_token'
  },
     'google-analytics': {
     client_id: process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID || '',
     client_secret: process.env.GOOGLE_ANALYTICS_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/google-analytics`,
    scope: [
      'https://www.googleapis.com/auth/analytics.readonly',
      'https://www.googleapis.com/auth/userinfo.email'
    ],
    auth_url: 'https://accounts.google.com/o/oauth2/v2/auth',
    token_url: 'https://oauth2.googleapis.com/token'
  },
  // Configurações para outras plataformas...
     'tiktok-ads': {
     client_id: process.env.NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID || '',
     client_secret: process.env.TIKTOK_ADS_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/tiktok-ads`,
    scope: ['user.info.basic', 'user.info.stats'],
    auth_url: 'https://ads.tiktok.com/marketing_api/auth',
    token_url: 'https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token/'
  },
     'linkedin-ads': {
     client_id: process.env.NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID || '',
     client_secret: process.env.LINKEDIN_ADS_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/linkedin-ads`,
    scope: ['r_ads', 'r_ads_reporting', 'r_liteprofile'],
    auth_url: 'https://www.linkedin.com/oauth/v2/authorization',
    token_url: 'https://www.linkedin.com/oauth/v2/accessToken'
  },
     'bing-ads': {
     client_id: process.env.NEXT_PUBLIC_BING_ADS_CLIENT_ID || '',
     client_secret: process.env.BING_ADS_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/bing-ads`,
    scope: ['https://ads.microsoft.com/msads.manage'],
    auth_url: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    token_url: 'https://login.microsoftonline.com/common/oauth2/v2.0/token'
  },
  // Redes sociais (para dados orgânicos)
     'instagram': {
     client_id: process.env.NEXT_PUBLIC_INSTAGRAM_CLIENT_ID || '',
     client_secret: process.env.INSTAGRAM_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/instagram`,
    scope: ['user_profile', 'user_media'],
    auth_url: 'https://api.instagram.com/oauth/authorize',
    token_url: 'https://api.instagram.com/oauth/access_token'
  },
     'facebook': {
     client_id: process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID || '',
     client_secret: process.env.FACEBOOK_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/facebook`,
    scope: ['pages_read_engagement', 'pages_show_list'],
    auth_url: 'https://www.facebook.com/v18.0/dialog/oauth',
    token_url: 'https://graph.facebook.com/v18.0/oauth/access_token'
  },
     'linkedin': {
     client_id: process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID || '',
     client_secret: process.env.LINKEDIN_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/linkedin`,
    scope: ['r_liteprofile', 'r_emailaddress'],
    auth_url: 'https://www.linkedin.com/oauth/v2/authorization',
    token_url: 'https://www.linkedin.com/oauth/v2/accessToken'
  },
     'youtube': {
     client_id: process.env.NEXT_PUBLIC_YOUTUBE_CLIENT_ID || '',
     client_secret: process.env.YOUTUBE_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/youtube`,
    scope: [
      'https://www.googleapis.com/auth/youtube.readonly',
      'https://www.googleapis.com/auth/userinfo.email'
    ],
    auth_url: 'https://accounts.google.com/o/oauth2/v2/auth',
    token_url: 'https://oauth2.googleapis.com/token'
  },
     'twitter': {
     client_id: process.env.NEXT_PUBLIC_TWITTER_CLIENT_ID || '',
     client_secret: process.env.TWITTER_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/twitter`,
    scope: ['tweet.read', 'users.read'],
    auth_url: 'https://twitter.com/i/oauth2/authorize',
    token_url: 'https://api.twitter.com/2/oauth2/token'
  },
     'pinterest': {
     client_id: process.env.NEXT_PUBLIC_PINTEREST_CLIENT_ID || '',
     client_secret: process.env.PINTEREST_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/pinterest`,
    scope: ['boards:read', 'pins:read'],
    auth_url: 'https://www.pinterest.com/oauth/',
    token_url: 'https://api.pinterest.com/v5/oauth/token'
  },
     'google-search-console': {
     client_id: process.env.NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_CLIENT_ID || '',
     client_secret: process.env.GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/google-search-console`,
    scope: [
      'https://www.googleapis.com/auth/webmasters.readonly',
      'https://www.googleapis.com/auth/userinfo.email'
    ],
    auth_url: 'https://accounts.google.com/o/oauth2/v2/auth',
    token_url: 'https://oauth2.googleapis.com/token'
  },
     'google-tag-manager': {
     client_id: process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CLIENT_ID || '',
     client_secret: process.env.GOOGLE_TAG_MANAGER_CLIENT_SECRET || '',
     redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/api/auth/callback/google-tag-manager`,
    scope: [
      'https://www.googleapis.com/auth/tagmanager.readonly',
      'https://www.googleapis.com/auth/userinfo.email'
    ],
    auth_url: 'https://accounts.google.com/o/oauth2/v2/auth',
    token_url: 'https://oauth2.googleapis.com/token'
  }
};

// =====================================================
// SERVIÇO PRINCIPAL DE INTEGRAÇÕES
// =====================================================

export class IntegrationService {
  
  // =====================================================
  // GERENCIAMENTO DE WORKSPACES
  // =====================================================

  static async getWorkspaces(): Promise<ApiResponse<Workspace[]>> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        return { data: null, error: 'Usuário não autenticado', success: false };
      }

      const { data, error } = await supabase
        .from('workspaces')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { data, error: null, success: true };
    } catch (error: any) {
      console.error('Erro ao buscar workspaces:', error);
      return { data: null, error: error.message, success: false };
    }
  }

  static async createWorkspace(workspaceData: Partial<Workspace>): Promise<ApiResponse<Workspace>> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        return { data: null, error: 'Usuário não autenticado', success: false };
      }

      const { data, error } = await supabase
        .from('workspaces')
        .insert([{ ...workspaceData, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;

      return { data, error: null, success: true };
    } catch (error: any) {
      console.error('Erro ao criar workspace:', error);
      return { data: null, error: error.message, success: false };
    }
  }

  // =====================================================
  // GERENCIAMENTO DE INTEGRAÇÕES
  // =====================================================

  static async getIntegrations(workspaceId: string): Promise<ApiResponse<WorkspaceIntegration[]>> {
    try {
      const { data, error } = await supabase
        .from('workspace_integrations')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return { data, error: null, success: true };
    } catch (error: any) {
      console.error('Erro ao buscar integrações:', error);
      return { data: null, error: error.message, success: false };
    }
  }

  static async createIntegration(
    workspaceId: string, 
    platform: PlatformType, 
    config: Record<string, any> = {}
  ): Promise<ApiResponse<WorkspaceIntegration>> {
    try {
      // Verificar se o workspace existe primeiro
      const { data: workspace, error: workspaceError } = await supabase
        .from('workspaces')
        .select('id')
        .eq('id', workspaceId)
        .single();

      if (workspaceError || !workspace) {
        return { 
          data: null, 
          error: `Workspace com ID ${workspaceId} não encontrado. Crie um workspace primeiro.`, 
          success: false 
        };
      }

      // Verificar se a integração já existe
      const { data: existingIntegration, error: checkError } = await supabase
        .from('workspace_integrations')
        .select('id')
        .eq('workspace_id', workspaceId)
        .eq('platform', platform)
        .single();

             if (existingIntegration) {
         // Buscar a integração completa
         const { data: fullIntegration, error: fetchError } = await supabase
           .from('workspace_integrations')
           .select('*')
           .eq('id', existingIntegration.id)
           .single();
         
         if (fetchError) throw fetchError;
         
         return { 
           data: fullIntegration, 
           error: null, 
           success: true 
         };
       }

      // Criar nova integração
      const integrationData = {
        workspace_id: workspaceId,
        platform,
        status: 'disconnected',
        config,
        sync_frequency: 'daily'
      };

      const { data, error } = await supabase
        .from('workspace_integrations')
        .insert([integrationData])
        .select()
        .single();

      if (error) {
        throw error;
      }

      return { data, error: null, success: true };
    } catch (error: any) {
      console.error('Erro ao criar integração:', error);
      return { data: null, error: error.message, success: false };
    }
  }

  static async updateIntegration(
    integrationId: string, 
    updates: Partial<WorkspaceIntegration>
  ): Promise<ApiResponse<WorkspaceIntegration>> {
    try {
      const { data, error } = await supabase
        .from('workspace_integrations')
        .update(updates)
        .eq('id', integrationId)
        .select()
        .single();

      if (error) throw error;

      return { data, error: null, success: true };
    } catch (error: any) {
      console.error('Erro ao atualizar integração:', error);
      return { data: null, error: error.message, success: false };
    }
  }

  // =====================================================
  // OAuth FLOW
  // =====================================================

  static getOAuthUrl(platform: PlatformType, workspaceId: string, returnUrl?: string): string {
    const config = OAUTH_CONFIGS[platform];
    
    // Verificação mais detalhada das configurações
    if (!config) {
      throw new Error(`Plataforma ${platform} não suportada`);
    }
    
         console.log(`🔍 Debug OAuth - ${platform}:`);
     console.log(`   Client ID: ${config.client_id ? '✅ Definido' : '❌ Não definido'}`);
     console.log(`   Client Secret: ${config.client_secret ? '✅ Definido' : '❌ Não definido'}`);
     console.log(`   Redirect URI: ${config.redirect_uri}`);
     console.log(`   Client ID Value: ${config.client_id}`);
     console.log(`   Client Secret Value: ${config.client_secret ? '***' : 'undefined'}`);
     console.log(`   Process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID: ${process.env.NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID}`);
     console.log(`   Process.env.GOOGLE_ADS_CLIENT_SECRET: ${process.env.GOOGLE_ADS_CLIENT_SECRET ? '***' : 'undefined'}`);
     
     // Verificar se as configurações OAuth estão disponíveis
     if (!config.client_id || !config.client_secret) {
       console.error(`❌ Configuração OAuth não encontrada para ${platform}`);
       console.error(`   Client ID: ${config.client_id}`);
       console.error(`   Client Secret: ${config.client_secret ? '***' : 'undefined'}`);
       throw new Error(`Configuração OAuth não encontrada para ${platform}. Configure as variáveis de ambiente.`);
     }
     
          if (!config.redirect_uri) {
       throw new Error(`Redirect URI não configurado para ${platform}. Verifique se NEXT_PUBLIC_APP_URL está definida.`);
     }

     console.log(`   Auth URL: ${config.auth_url}`);
     console.log(`   Redirect URI: ${config.redirect_uri}`);
     console.log(`   Client ID: ${config.client_id}`);
     console.log(`   Scope: ${config.scope.join(' ')}`);

    const state: OAuthState = {
      platform,
      workspace_id: workspaceId,
      return_url: returnUrl
    };

    const params = new URLSearchParams({
      client_id: config.client_id,
      redirect_uri: config.redirect_uri,
      response_type: 'code',
      scope: config.scope.join(' '),
      state: btoa(JSON.stringify(state)), // Encode state
      access_type: 'offline',
      prompt: 'consent'
    });

    const oauthUrl = `${config.auth_url}?${params.toString()}`;
    console.log(`   OAuth URL: ${oauthUrl}`);
    
    return oauthUrl;
  }

  static async handleOAuthCallback(
    platform: PlatformType, 
    code: string, 
    state: string
  ): Promise<ApiResponse<OAuthToken>> {
    try {
      const config = OAUTH_CONFIGS[platform];
      const oauthState: OAuthState = JSON.parse(atob(state));

      const tokenResponse = await fetch(config.token_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: config.client_id,
          client_secret: config.client_secret,
          code,
          grant_type: 'authorization_code',
          redirect_uri: config.redirect_uri,
        }),
      });

      if (!tokenResponse.ok) {
        throw new Error('Erro ao obter token de acesso');
      }

      const tokenData: OAuthToken = await tokenResponse.json();

      // Salvar token na integração
      await this.updateIntegration(
        oauthState.workspace_id,
        {
          status: 'connected',
          access_token: tokenData.access_token,
          refresh_token: tokenData.refresh_token,
          token_expires_at: new Date(Date.now() + tokenData.expires_in * 1000).toISOString(),
          last_sync_at: new Date().toISOString()
        }
      );

      return { data: tokenData, error: null, success: true };
    } catch (error: any) {
      console.error('Erro no callback OAuth:', error);
      return { data: null, error: error.message, success: false };
    }
  }

  // =====================================================
  // SINCRONIZAÇÃO DE DADOS
  // =====================================================

  static async syncPlatformData(
    workspaceId: string, 
    platform: PlatformType
  ): Promise<ApiResponse<boolean>> {
    try {
      // Buscar integração
      const { data: integration, error: integrationError } = await supabase
        .from('workspace_integrations')
        .select('*')
        .eq('workspace_id', workspaceId)
        .eq('platform', platform)
        .single();

      if (integrationError || !integration) {
        throw new Error('Integração não encontrada');
      }

      if (integration.status !== 'connected') {
        throw new Error('Integração não está conectada');
      }

      // Verificar se o token expirou
      if (integration.token_expires_at && new Date(integration.token_expires_at) < new Date()) {
        await this.refreshToken(integration);
      }

      // Sincronizar dados baseado na plataforma
      switch (platform) {
        case 'google-ads':
          await this.syncGoogleAdsData(workspaceId, integration.access_token!);
          break;
        case 'meta-ads':
          await this.syncMetaAdsData(workspaceId, integration.access_token!);
          break;
        case 'google-analytics':
          await this.syncGoogleAnalyticsData(workspaceId, integration.access_token!);
          break;
        default:
          throw new Error(`Sincronização não implementada para ${platform}`);
      }

             // Atualizar última sincronização
       await this.updateIntegration(integration.id, {
         last_sync_at: new Date().toISOString(),
         error_message: undefined
       });

      return { data: true, error: null, success: true };
    } catch (error: any) {
      console.error(`Erro ao sincronizar ${platform}:`, error);
      
      // Atualizar erro na integração
      const { data: integration } = await supabase
        .from('workspace_integrations')
        .select('id')
        .eq('workspace_id', workspaceId)
        .eq('platform', platform)
        .single();

      if (integration) {
        await this.updateIntegration(integration.id, {
          error_message: error.message,
          status: 'error'
        });
      }

      return { data: false, error: error.message, success: false };
    }
  }

  // =====================================================
  // MÉTODOS ESPECÍFICOS POR PLATAFORMA
  // =====================================================

  private static async refreshToken(integration: WorkspaceIntegration): Promise<void> {
    // Implementar refresh token para cada plataforma
    console.log('Refreshing token for:', integration.platform);
  }

  private static async syncGoogleAdsData(workspaceId: string, accessToken: string): Promise<void> {
    // Implementar sincronização do Google Ads
    console.log('Syncing Google Ads data for workspace:', workspaceId);
  }

  private static async syncMetaAdsData(workspaceId: string, accessToken: string): Promise<void> {
    // Implementar sincronização do Meta Ads
    console.log('Syncing Meta Ads data for workspace:', workspaceId);
  }

  private static async syncGoogleAnalyticsData(workspaceId: string, accessToken: string): Promise<void> {
    // Implementar sincronização do Google Analytics
    console.log('Syncing Google Analytics data for workspace:', workspaceId);
  }
} 