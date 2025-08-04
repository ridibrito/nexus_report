-- Script para criar workspace de teste diretamente no Supabase
-- Execute este script no SQL Editor do Supabase

-- Inserir workspace de teste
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
  '550e8400-e29b-41d4-a716-446655440000',
  'coruss consultoria',
  'contato@coruss.com.br',
  '(11) 99999-9999',
  'https://coruss.com.br',
  'Consultoria',
  '550e8400-e29b-41d4-a716-446655440000',
  NOW(),
  NOW()
) ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  website = EXCLUDED.website,
  industry = EXCLUDED.industry,
  updated_at = NOW();

-- Verificar se foi inserido
SELECT * FROM workspaces WHERE id = '550e8400-e29b-41d4-a716-446655440000'; 