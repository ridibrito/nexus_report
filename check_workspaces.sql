-- Script para verificar e criar workspaces no Supabase
-- Execute este script no SQL Editor do Supabase

-- 1. Verificar workspaces existentes
SELECT 
  id,
  name,
  email,
  user_id,
  created_at
FROM workspaces
ORDER BY created_at DESC;

-- 2. Verificar integrações existentes
SELECT 
  id,
  workspace_id,
  platform,
  status,
  created_at
FROM workspace_integrations
ORDER BY created_at DESC;

-- 3. Se não houver workspaces, criar um de teste
INSERT INTO workspaces (
  id,
  name,
  email,
  phone,
  website,
  industry,
  user_id,
  created_at,
  updated_at
) VALUES (
  'ae73bdc2-a56c-421e-818d-9e53f927ad91',
  'coruss consultoria',
  'contato@coruss.com.br',
  '(11) 99999-9999',
  'https://coruss.com.br',
  'Consultoria',
  'fe062577-b2c4-41bc-86',
  NOW(),
  NOW()
) ON CONFLICT (id) DO NOTHING;

-- 4. Verificar novamente após inserção
SELECT 
  id,
  name,
  email,
  user_id,
  created_at
FROM workspaces
ORDER BY created_at DESC; 