-- Script para desabilitar temporariamente as políticas RLS para teste
-- Execute este script no SQL Editor do Supabase

-- Desabilitar RLS nas tabelas para teste
ALTER TABLE workspaces DISABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_integrations DISABLE ROW LEVEL SECURITY;

-- Verificar se as políticas foram desabilitadas
SELECT 
  schemaname,
  tablename,
  rowsecurity
FROM pg_tables 
WHERE tablename IN ('workspaces', 'workspace_integrations');

-- NOTA: Lembre-se de reabilitar as políticas após os testes:
-- ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE workspace_integrations ENABLE ROW LEVEL SECURITY; 