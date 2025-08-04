-- Configurar Storage para Avatars (Versão Segura)
-- Execute este script no SQL Editor do Supabase

-- Criar bucket para avatars (se não existir)
-- Nota: Buckets devem ser criados via Dashboard do Supabase
-- Vá em Storage > New Bucket > Nome: "avatars" > Public: true

-- Política para permitir upload de avatars
DO $$ 
BEGIN 
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'objects' 
        AND policyname = 'Users can upload avatars'
    ) THEN
        CREATE POLICY "Users can upload avatars" ON storage.objects
        FOR INSERT WITH CHECK (
            bucket_id = 'avatars' AND 
            auth.uid()::text = (storage.foldername(name))[1]
        );
    END IF;
END $$;

-- Política para permitir visualização de avatars
DO $$ 
BEGIN 
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'objects' 
        AND policyname = 'Anyone can view avatars'
    ) THEN
        CREATE POLICY "Anyone can view avatars" ON storage.objects
        FOR SELECT USING (bucket_id = 'avatars');
    END IF;
END $$;

-- Política para permitir atualização de avatars
DO $$ 
BEGIN 
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'objects' 
        AND policyname = 'Users can update own avatars'
    ) THEN
        CREATE POLICY "Users can update own avatars" ON storage.objects
        FOR UPDATE USING (
            bucket_id = 'avatars' AND 
            auth.uid()::text = (storage.foldername(name))[1]
        );
    END IF;
END $$;

-- Política para permitir exclusão de avatars
DO $$ 
BEGIN 
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'objects' 
        AND policyname = 'Users can delete own avatars'
    ) THEN
        CREATE POLICY "Users can delete own avatars" ON storage.objects
        FOR DELETE USING (
            bucket_id = 'avatars' AND 
            auth.uid()::text = (storage.foldername(name))[1]
        );
    END IF;
END $$; 