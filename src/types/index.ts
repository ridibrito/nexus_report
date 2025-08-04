// Tipos de usuário
export interface User {
  id: string;
  email: string;
  name?: string;
  created_at: string;
  updated_at: string;
}

// Tipos de workspace
export interface Workspace {
  id: string;
  name: string;
  description?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  budget_total: number;
  budget_spent: number;
  budget_alert_threshold: number;
  is_active: boolean;
}

// Tipos de integração de dados
export interface DataIntegration {
  id: string;
  workspace_id: string;
  platform: 'google_ads' | 'meta_ads' | 'tiktok_ads' | 'linkedin_ads' | 'google_analytics';
  account_name: string;
  account_id: string;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Tipos de dados de performance
export interface PerformanceData {
  id: string;
  workspace_id: string;
  integration_id: string;
  date: string;
  platform: string;
  campaign_name: string;
  campaign_id: string;
  cost: number;
  impressions: number;
  clicks: number;
  conversions: number;
  conversion_value: number;
  ctr: number;
  cpc: number;
  cpm: number;
  conversion_rate: number;
  roas: number;
  created_at: string;
}

// Tipos de relatórios
export interface Report {
  id: string;
  workspace_id: string;
  name: string;
  description?: string;
  date_range: {
    start: string;
    end: string;
  };
  filters: {
    platforms?: string[];
    campaigns?: string[];
  };
  created_at: string;
  updated_at: string;
}

// Tipos de notificações
export interface Notification {
  id: string;
  user_id: string;
  workspace_id?: string;
  type: 'budget_alert' | 'report_ready' | 'integration_error';
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

// Tipos de configurações
export interface UserSettings {
  user_id: string;
  email_notifications: boolean;
  budget_alerts: boolean;
  report_scheduling: boolean;
  theme: 'light' | 'dark';
  language: 'pt-BR' | 'en';
  created_at: string;
  updated_at: string;
}

// Tipos de cobrança
export interface Billing {
  id: string;
  workspace_id: string;
  amount: number;
  description: string;
  status: 'pending' | 'paid' | 'cancelled';
  payment_method: 'pix' | 'boleto' | 'credit_card';
  due_date: string;
  paid_at?: string;
  created_at: string;
  updated_at: string;
}

// Tipos de resposta da API
export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

// Tipos de filtros
export interface DateRange {
  start: string;
  end: string;
}

export interface DashboardFilters {
  dateRange: DateRange;
  platforms?: string[];
  campaigns?: string[];
}

// Tipos de métricas agregadas
export interface AggregatedMetrics {
  total_cost: number;
  total_impressions: number;
  total_clicks: number;
  total_conversions: number;
  total_conversion_value: number;
  average_ctr: number;
  average_cpc: number;
  average_cpm: number;
  average_conversion_rate: number;
  average_roas: number;
}

// Tipos de gráficos
export interface ChartData {
  date: string;
  value: number;
  platform?: string;
  campaign?: string;
}

// Tipos de distribuição
export interface DistributionData {
  label: string;
  value: number;
  percentage: number;
} 