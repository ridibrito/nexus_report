-- =====================================================
-- CONFIGURAÇÃO MÍNIMA DO BANCO - NEXUS REPORTS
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
  platform VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'disconnected',
  access_token TEXT,
  refresh_token TEXT,
  token_expires_at TIMESTAMP WITH TIME ZONE,
  config JSONB DEFAULT '{}',
  last_sync_at TIMESTAMP WITH TIME ZONE,
  sync_frequency VARCHAR(50) DEFAULT 'daily',
  error_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(workspace_id, platform)
);

-- Tabela de Relatórios
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  report_type VARCHAR(100) NOT NULL,
  template VARCHAR(100),
  data JSONB DEFAULT '{}',
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  scheduled_at TIMESTAMP WITH TIME ZONE,
  status VARCHAR(50) DEFAULT 'draft',
  recipients JSONB DEFAULT '[]',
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

-- Dados do Meta Ads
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
  avg_session_duration INTEGER DEFAULT 0,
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
  sync_frequency VARCHAR(50) DEFAULT 'daily',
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
  template_type VARCHAR(100) NOT NULL,
  config JSONB NOT NULL,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- RLS BÁSICO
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

-- Políticas básicas para workspaces
CREATE POLICY "Users can view their own workspaces" ON workspaces
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own workspaces" ON workspaces
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own workspaces" ON workspaces
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own workspaces" ON workspaces
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas básicas para workspace_integrations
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

-- Políticas básicas para reports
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

-- Políticas básicas para dados das plataformas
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

-- Políticas básicas para sync_configurations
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

-- Políticas básicas para report_templates
CREATE POLICY "Users can view report templates" ON report_templates
  FOR SELECT USING (true);

-- =====================================================
-- DADOS INICIAIS
-- =====================================================

-- Inserir templates de relatório padrão
INSERT INTO report_templates (name, description, template_type, config, is_default) VALUES
  ('Relatório Mensal de Performance', 'Relatório completo com métricas de todas as plataformas', 'performance', '{"sections": ["overview", "campaigns", "audience", "conversions"], "period": "monthly"}', true),
  ('Relatório Semanal de Campanhas', 'Foco em campanhas ativas e performance', 'campaign', '{"sections": ["campaigns", "ads", "keywords"], "period": "weekly"}', false),
  ('Relatório de Audiência', 'Análise detalhada do público-alvo', 'audience', '{"sections": ["demographics", "interests", "behavior"], "period": "monthly"}', false)
ON CONFLICT DO NOTHING;

-- =====================================================
-- MENSAGEM DE CONFIRMAÇÃO
-- =====================================================

DO $$
BEGIN
  RAISE NOTICE 'Banco de dados Nexus Reports configurado com sucesso!';
  RAISE NOTICE 'Tabelas criadas: workspaces, workspace_integrations, reports, google_ads_data, meta_ads_data, google_analytics_data, sync_configurations, report_templates';
  RAISE NOTICE 'Políticas RLS configuradas';
  RAISE NOTICE 'Dados iniciais inseridos';
END $$; 