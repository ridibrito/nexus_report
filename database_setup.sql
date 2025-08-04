-- =====================================================
-- CONFIGURAÇÃO DO BANCO DE DADOS - NEXUS REPORTS
-- =====================================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- TABELAS PRINCIPAIS
-- =====================================================

-- Tabela de Clientes (Workspaces)
CREATE TABLE IF NOT EXISTS workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  website VARCHAR(255),
  industry VARCHAR(100),
  logo_url VARCHAR(500),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de Integrações
CREATE TABLE IF NOT EXISTS workspace_integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  platform VARCHAR(100) NOT NULL, -- 'google-ads', 'meta-ads', 'tiktok-ads', etc.
  status VARCHAR(50) DEFAULT 'disconnected', -- 'connected', 'disconnected', 'pending', 'error'
  access_token TEXT,
  refresh_token TEXT,
  token_expires_at TIMESTAMP WITH TIME ZONE,
  config JSONB DEFAULT '{}', -- Configurações específicas da plataforma
  last_sync_at TIMESTAMP WITH TIME ZONE,
  sync_frequency VARCHAR(50) DEFAULT 'daily', -- 'hourly', 'daily', 'weekly'
  error_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint única
  UNIQUE(workspace_id, platform)
);

-- Tabela de Relatórios
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(100) NOT NULL, -- 'performance', 'campaign', 'audience', 'custom'
  template VARCHAR(100), -- 'monthly', 'weekly', 'custom'
  data JSONB DEFAULT '{}', -- Dados do relatório
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  scheduled_at TIMESTAMP WITH TIME ZONE,
  status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'generated', 'sent', 'archived'
  recipients JSONB DEFAULT '[]', -- Lista de emails para envio
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TABELAS DE DADOS DAS PLATAFORMAS
-- =====================================================

-- Dados do Google Ads
CREATE TABLE IF NOT EXISTS google_ads_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  campaign_id VARCHAR(100),
  campaign_name VARCHAR(255),
  ad_group_id VARCHAR(100),
  ad_group_name VARCHAR(255),
  keyword_id VARCHAR(100),
  keyword_text VARCHAR(255),
  impressions INTEGER DEFAULT 0,
  clicks INTEGER DEFAULT 0,
  cost DECIMAL(10,2) DEFAULT 0,
  conversions INTEGER DEFAULT 0,
  conversion_value DECIMAL(10,2) DEFAULT 0,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Dados do Meta Ads (Facebook/Instagram)
CREATE TABLE IF NOT EXISTS meta_ads_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  campaign_id VARCHAR(100),
  campaign_name VARCHAR(255),
  ad_set_id VARCHAR(100),
  ad_set_name VARCHAR(255),
  ad_id VARCHAR(100),
  ad_name VARCHAR(255),
  impressions INTEGER DEFAULT 0,
  clicks INTEGER DEFAULT 0,
  spend DECIMAL(10,2) DEFAULT 0,
  reach INTEGER DEFAULT 0,
  frequency DECIMAL(5,2) DEFAULT 0,
  cpm DECIMAL(10,2) DEFAULT 0,
  cpc DECIMAL(10,2) DEFAULT 0,
  ctr DECIMAL(5,2) DEFAULT 0,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Dados do Google Analytics
CREATE TABLE IF NOT EXISTS google_analytics_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  page_path VARCHAR(500),
  page_title VARCHAR(255),
  source VARCHAR(100),
  medium VARCHAR(100),
  campaign VARCHAR(255),
  sessions INTEGER DEFAULT 0,
  users INTEGER DEFAULT 0,
  pageviews INTEGER DEFAULT 0,
  bounce_rate DECIMAL(5,2) DEFAULT 0,
  avg_session_duration INTEGER DEFAULT 0, -- em segundos
  goal_completions INTEGER DEFAULT 0,
  goal_value DECIMAL(10,2) DEFAULT 0,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- TABELAS DE CONFIGURAÇÃO
-- =====================================================

-- Configurações de Sincronização
CREATE TABLE IF NOT EXISTS sync_configurations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  platform VARCHAR(100) NOT NULL,
  sync_enabled BOOLEAN DEFAULT true,
  sync_frequency VARCHAR(50) DEFAULT 'daily', -- 'hourly', 'daily', 'weekly'
  last_sync_at TIMESTAMP WITH TIME ZONE,
  next_sync_at TIMESTAMP WITH TIME ZONE,
  sync_errors INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(workspace_id, platform)
);

-- Templates de Relatório
CREATE TABLE IF NOT EXISTS report_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(100) NOT NULL, -- 'performance', 'campaign', 'audience'
  config JSONB NOT NULL, -- Configuração do template
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- ÍNDICES PARA PERFORMANCE
-- =====================================================

-- Índices para workspaces
CREATE INDEX IF NOT EXISTS idx_workspaces_user_created ON workspaces(user_id, created_at DESC);

-- Índices para workspace_integrations
CREATE INDEX IF NOT EXISTS idx_integrations_workspace_platform ON workspace_integrations(workspace_id, platform);

-- Índices para reports
CREATE INDEX IF NOT EXISTS idx_reports_workspace_type ON reports(workspace_id, type);
CREATE INDEX IF NOT EXISTS idx_reports_workspace_created ON reports(workspace_id, created_at DESC);

-- Índices para google_ads_data
CREATE INDEX IF NOT EXISTS idx_google_ads_workspace_date ON google_ads_data(workspace_id, date);
CREATE INDEX IF NOT EXISTS idx_google_ads_campaign ON google_ads_data(campaign_id);
CREATE INDEX IF NOT EXISTS idx_google_ads_campaign_date ON google_ads_data(campaign_id, date);

-- Índices para meta_ads_data
CREATE INDEX IF NOT EXISTS idx_meta_ads_workspace_date ON meta_ads_data(workspace_id, date);
CREATE INDEX IF NOT EXISTS idx_meta_ads_campaign ON meta_ads_data(campaign_id);
CREATE INDEX IF NOT EXISTS idx_meta_ads_campaign_date ON meta_ads_data(campaign_id, date);

-- Índices para google_analytics_data
CREATE INDEX IF NOT EXISTS idx_ga_workspace_date ON google_analytics_data(workspace_id, date);
CREATE INDEX IF NOT EXISTS idx_ga_source_medium ON google_analytics_data(source, medium);
CREATE INDEX IF NOT EXISTS idx_ga_source_date ON google_analytics_data(source, date);

-- =====================================================
-- FUNÇÕES E TRIGGERS
-- =====================================================

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para updated_at
CREATE TRIGGER update_workspaces_updated_at BEFORE UPDATE ON workspaces FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_workspace_integrations_updated_at BEFORE UPDATE ON workspace_integrations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reports_updated_at BEFORE UPDATE ON reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_sync_configurations_updated_at BEFORE UPDATE ON sync_configurations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_report_templates_updated_at BEFORE UPDATE ON report_templates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- RLS (ROW LEVEL SECURITY)
-- =====================================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_ads_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE meta_ads_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_analytics_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE sync_configurations ENABLE ROW LEVEL SECURITY;
ALTER TABLE report_templates ENABLE ROW LEVEL SECURITY;

-- Políticas para workspaces
CREATE POLICY "Users can view their own workspaces" ON workspaces
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own workspaces" ON workspaces
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own workspaces" ON workspaces
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own workspaces" ON workspaces
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas para workspace_integrations
CREATE POLICY "Users can view integrations of their workspaces" ON workspace_integrations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = workspace_integrations.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage integrations of their workspaces" ON workspace_integrations
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = workspace_integrations.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

-- Políticas para reports
CREATE POLICY "Users can view reports of their workspaces" ON reports
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = reports.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage reports of their workspaces" ON reports
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = reports.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

-- Políticas para dados das plataformas
CREATE POLICY "Users can view platform data of their workspaces" ON google_ads_data
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = google_ads_data.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view platform data of their workspaces" ON meta_ads_data
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = meta_ads_data.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can view platform data of their workspaces" ON google_analytics_data
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = google_analytics_data.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

-- Políticas para sync_configurations
CREATE POLICY "Users can view sync configs of their workspaces" ON sync_configurations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = sync_configurations.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage sync configs of their workspaces" ON sync_configurations
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM workspaces 
      WHERE workspaces.id = sync_configurations.workspace_id 
      AND workspaces.user_id = auth.uid()
    )
  );

-- Políticas para report_templates (templates são públicos, mas podem ser personalizados)
CREATE POLICY "Users can view report templates" ON report_templates
  FOR SELECT USING (true);

-- =====================================================
-- DADOS INICIAIS
-- =====================================================

-- Inserir templates de relatório padrão
INSERT INTO report_templates (name, description, type, config, is_default) VALUES
(
  'Relatório Mensal de Performance',
  'Relatório completo com métricas de todas as plataformas',
  'performance',
  '{"sections": ["overview", "campaigns", "audience", "conversions"], "period": "monthly"}',
  true
),
(
  'Relatório Semanal de Campanhas',
  'Foco em campanhas ativas e performance',
  'campaign',
  '{"sections": ["campaigns", "ads", "keywords"], "period": "weekly"}',
  false
),
(
  'Relatório de Audiência',
  'Análise detalhada do público-alvo',
  'audience',
  '{"sections": ["demographics", "interests", "behavior"], "period": "monthly"}',
  false
); 