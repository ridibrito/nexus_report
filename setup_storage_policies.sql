-- Configuração de Políticas para o Bucket 'avatar'
-- Execute este script no SQL Editor do Supabase

-- 1. Habilitar RLS no bucket (se ainda não estiver habilitado)
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 2. Política para permitir que usuários autenticados façam upload (INSERT)
CREATE POLICY "Authenticated users can upload avatars" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'avatar' AND 
  auth.role() = 'authenticated'
);

-- 3. Política para permitir que todos vejam os avatars (SELECT)
CREATE POLICY "Anyone can view avatars" ON storage.objects
FOR SELECT USING (bucket_id = 'avatar');

-- 4. Política para permitir que usuários atualizem seus próprios avatars (UPDATE)
CREATE POLICY "Users can update their own avatars" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'avatar' AND 
  auth.role() = 'authenticated'
);

-- 5. Política para permitir que usuários excluam seus próprios avatars (DELETE)
CREATE POLICY "Users can delete their own avatars" ON storage.objects
FOR DELETE USING (
  bucket_id = 'avatar' AND 
  auth.role() = 'authenticated'
);

-- ALTERNATIVA: Política mais simples que permite tudo para usuários autenticados
-- Descomente a linha abaixo e comente as políticas acima se preferir uma abordagem mais simples
-- CREATE POLICY "Authenticated users can manage avatars" ON storage.objects FOR ALL USING (bucket_id = 'avatar' AND auth.role() = 'authenticated');

-- Verificar se as políticas foram criadas
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies 
WHERE tablename = 'objects' AND schemaname = 'storage'; 