// =====================================================
// TIPOS PARA INTEGRAÇÕES - NEXUS REPORTS
// =====================================================

export interface Workspace {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  website?: string;
  industry?: string;
  logo_url?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceIntegration {
  id: string;
  workspace_id: string;
  platform: PlatformType;
  status: IntegrationStatus;
  access_token?: string;
  refresh_token?: string;
  token_expires_at?: string;
  config: Record<string, any>;
  last_sync_at?: string;
  sync_frequency: SyncFrequency;
  error_message?: string;
  created_at: string;
  updated_at: string;
}

export type PlatformType = 
  | 'google-ads'
  | 'meta-ads'
  | 'tiktok-ads'
  | 'linkedin-ads'
  | 'bing-ads'
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'youtube'
  | 'twitter'
  | 'pinterest'
  | 'google-analytics'
  | 'google-search-console'
  | 'google-tag-manager';

export type IntegrationStatus = 'connected' | 'disconnected' | 'pending' | 'error';

export type SyncFrequency = 'hourly' | 'daily' | 'weekly';

export interface GoogleAdsConfig {
  customer_id?: string;
  manager_id?: string;
  refresh_token?: string;
  access_token?: string;
  token_expires_at?: string;
}

export interface MetaAdsConfig {
  ad_account_id?: string;
  access_token?: string;
  token_expires_at?: string;
  permissions?: string[];
}

export interface GoogleAnalyticsConfig {
  property_id?: string;
  view_id?: string;
  access_token?: string;
  refresh_token?: string;
  token_expires_at?: string;
}

export interface IntegrationConfig {
  'google-ads': GoogleAdsConfig;
  'meta-ads': MetaAdsConfig;
  'google-analytics': GoogleAnalyticsConfig;
  [key: string]: Record<string, any>;
}

// =====================================================
// TIPOS PARA DADOS DAS PLATAFORMAS
// =====================================================

export interface GoogleAdsData {
  id: string;
  workspace_id: string;
  campaign_id?: string;
  campaign_name?: string;
  ad_group_id?: string;
  ad_group_name?: string;
  keyword_id?: string;
  keyword_text?: string;
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
  conversion_value: number;
  date: string;
  created_at: string;
}

export interface MetaAdsData {
  id: string;
  workspace_id: string;
  campaign_id?: string;
  campaign_name?: string;
  ad_set_id?: string;
  ad_set_name?: string;
  ad_id?: string;
  ad_name?: string;
  impressions: number;
  clicks: number;
  spend: number;
  reach: number;
  frequency: number;
  cpm: number;
  cpc: number;
  ctr: number;
  date: string;
  created_at: string;
}

export interface GoogleAnalyticsData {
  id: string;
  workspace_id: string;
  page_path?: string;
  page_title?: string;
  source?: string;
  medium?: string;
  campaign?: string;
  sessions: number;
  users: number;
  pageviews: number;
  bounce_rate: number;
  avg_session_duration: number;
  goal_completions: number;
  goal_value: number;
  date: string;
  created_at: string;
}

// =====================================================
// TIPOS PARA RELATÓRIOS
// =====================================================

export interface Report {
  id: string;
  workspace_id: string;
  title: string;
  description?: string;
  report_type: ReportType; // Mudou de 'type' para 'report_type'
  template?: string;
  data: Record<string, any>;
  generated_at: string;
  scheduled_at?: string;
  status: ReportStatus;
  recipients: string[];
  created_at: string;
  updated_at: string;
}

export type ReportType = 'performance' | 'campaign' | 'audience' | 'custom';
export type ReportStatus = 'draft' | 'generated' | 'sent' | 'archived';

export interface ReportTemplate {
  id: string;
  name: string;
  description?: string;
  template_type: ReportType; // Mudou de 'type' para 'template_type'
  config: Record<string, any>;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

// =====================================================
// TIPOS PARA CONFIGURAÇÕES DE SINCRONIZAÇÃO
// =====================================================

export interface SyncConfiguration {
  id: string;
  workspace_id: string;
  platform: PlatformType;
  sync_enabled: boolean;
  sync_frequency: SyncFrequency;
  last_sync_at?: string;
  next_sync_at?: string;
  sync_errors: number;
  created_at: string;
  updated_at: string;
}

// =====================================================
// TIPOS PARA RESPOSTAS DE API
// =====================================================

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// =====================================================
// TIPOS PARA OAuth
// =====================================================

export interface OAuthConfig {
  client_id: string;
  client_secret: string;
  redirect_uri: string;
  scope: string[];
  auth_url: string;
  token_url: string;
}

export interface OAuthToken {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  token_type: string;
  scope?: string;
}

export interface OAuthState {
  platform: PlatformType;
  workspace_id: string;
  return_url?: string;
} 