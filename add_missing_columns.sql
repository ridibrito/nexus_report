-- =====================================================
-- ADICIONAR COLUNAS FALTANTES - NEXUS REPORTS
-- =====================================================

-- Verificar e adicionar coluna email se não existir
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'workspaces' AND column_name = 'email'
    ) THEN
        ALTER TABLE workspaces ADD COLUMN email VARCHAR(255);
    END IF;
END $$;

-- Verificar e adicionar coluna phone se não existir
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'workspaces' AND column_name = 'phone'
    ) THEN
        ALTER TABLE workspaces ADD COLUMN phone VARCHAR(50);
    END IF;
END $$;

-- Verificar e adicionar coluna website se não existir
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'workspaces' AND column_name = 'website'
    ) THEN
        ALTER TABLE workspaces ADD COLUMN website VARCHAR(255);
    END IF;
END $$;

-- Verificar e adicionar coluna industry se não existir
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'workspaces' AND column_name = 'industry'
    ) THEN
        ALTER TABLE workspaces ADD COLUMN industry VARCHAR(100);
    END IF;
END $$;

-- Verificar e adicionar coluna logo_url se não existir
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'workspaces' AND column_name = 'logo_url'
    ) THEN
        ALTER TABLE workspaces ADD COLUMN logo_url VARCHAR(500);
    END IF;
END $$;

-- Verificar e adicionar coluna updated_at se não existir
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'workspaces' AND column_name = 'updated_at'
    ) THEN
        ALTER TABLE workspaces ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();
    END IF;
END $$;

-- =====================================================
-- MENSAGEM DE CONFIRMAÇÃO
-- =====================================================

DO $$
BEGIN
    RAISE NOTICE 'Colunas verificadas e adicionadas com sucesso!';
    RAISE NOTICE 'Tabela workspaces agora tem todas as colunas necessárias';
END $$; 