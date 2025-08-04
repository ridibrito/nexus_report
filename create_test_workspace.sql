-- =====================================================
-- CRIAR WORKSPACE DE TESTE
-- =====================================================

-- Inserir workspace de teste (versão robusta)
INSERT INTO workspaces (id, name, email, phone, website, industry, user_id) VALUES
  (
    '550e8400-e29b-41d4-a716-446655440000',
    'Marketing Digital Pro',
    'contato@marketingdigitalpro.com',
    '(11) 99999-9999',
    'https://marketingdigitalpro.com',
    'marketing',
    COALESCE((SELECT id FROM auth.users LIMIT 1), gen_random_uuid()) -- Fallback se não houver usuários
  )
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  email = EXCLUDED.email,
  phone = EXCLUDED.phone,
  website = EXCLUDED.website,
  industry = EXCLUDED.industry,
  updated_at = NOW()
WHERE workspaces.id = EXCLUDED.id;

-- Verificar se foi inserido
SELECT * FROM workspaces WHERE id = '550e8400-e29b-41d4-a716-446655440000'; 