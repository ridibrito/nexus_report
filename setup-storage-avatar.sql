-- Configurar Storage para Avatar (singular)
-- Execute este script no SQL Editor do Supabase

-- Remover políticas existentes (se houver)
DROP POLICY IF EXISTS "Users can upload avatars" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view avatars" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own avatars" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own avatars" ON storage.objects;

-- Criar políticas para o bucket 'avatar'
CREATE POLICY "Users can upload avatar" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'avatar');

CREATE POLICY "Anyone can view avatar" ON storage.objects
FOR SELECT USING (bucket_id = 'avatar');

CREATE POLICY "Users can update own avatar" ON storage.objects
FOR UPDATE USING (bucket_id = 'avatar');

CREATE POLICY "Users can delete own avatar" ON storage.objects
FOR DELETE USING (bucket_id = 'avatar'); 