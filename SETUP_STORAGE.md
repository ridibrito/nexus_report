# Configuração do Supabase Storage para Avatars

## 1. Criar o Bucket 'avatar'

### No Painel do Supabase:
1. Acesse seu projeto no [Supabase Dashboard](https://supabase.com/dashboard)
2. Navegue para **Storage** no menu lateral
3. Clique em **"New Bucket"**
  4. Configure o bucket:
     - **Name**: `avatar`
     - **Public bucket**: ✅ **MARQUE ESTA OPÇÃO**
     - **File size limit**: 5MB (ou o valor desejado)
     - **Allowed MIME types**: `image/*`
  5. Clique em **"Create bucket"**

## 2. Configurar Políticas RLS

### Opção A: Política Simples (Recomendada)
Execute este SQL no **SQL Editor** do Supabase:

```sql
-- Política simples que permite tudo para usuários autenticados
CREATE POLICY "Authenticated users can manage avatars" 
ON storage.objects 
FOR ALL 
USING (bucket_id = 'avatar' AND auth.role() = 'authenticated');
```

### Opção B: Políticas Detalhadas
Se preferir políticas mais específicas:

```sql
-- 1. Habilitar RLS no bucket
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 2. Política para upload (INSERT)
CREATE POLICY "Authenticated users can upload avatars" 
ON storage.objects
FOR INSERT 
WITH CHECK (
  bucket_id = 'avatar' AND 
  auth.role() = 'authenticated'
);

-- 3. Política para visualização (SELECT)
CREATE POLICY "Anyone can view avatars" 
ON storage.objects
FOR SELECT 
USING (bucket_id = 'avatar');

-- 4. Política para atualização (UPDATE)
CREATE POLICY "Users can update their own avatars" 
ON storage.objects
FOR UPDATE 
USING (
  bucket_id = 'avatar' AND 
  auth.role() = 'authenticated'
);

-- 5. Política para exclusão (DELETE)
CREATE POLICY "Users can delete their own avatars" 
ON storage.objects
FOR DELETE 
USING (
  bucket_id = 'avatar' AND 
  auth.role() = true
);
```

## 3. Verificar Configuração

### Verificar se o bucket foi criado:
1. Vá para **Storage** → **Buckets**
2. Confirme que existe um bucket chamado `avatar`
3. Verifique se está marcado como **Public**

### Verificar se as políticas foram aplicadas:
1. Vá para **Storage** → **Policies**
2. Confirme que existem políticas para o bucket `avatar`

## 4. Testar a Configuração

Após configurar:
1. Volte para a aplicação
2. Vá para a página de perfil
3. Clique no botão **"Testar"** primeiro
4. Se o teste passar, tente fazer upload de uma imagem

## 5. Estrutura de Arquivos

Os avatars serão salvos com esta estrutura:
```
avatar/
├── [user-id-1]/
│   ├── 1234567890.jpg
│   └── 1234567891.png
├── [user-id-2]/
│   └── 1234567892.jpg
└── ...
```

Cada usuário terá sua própria pasta com seu ID como nome.

## 6. Troubleshooting

### Erro "Bucket not found":
- ✅ Verifique se o bucket `avatar` foi criado
- ✅ Confirme que o nome está exatamente como `avatar` (sem espaços)

### Erro "Policy violation":
- ✅ Execute o SQL das políticas
- ✅ Verifique se o usuário está autenticado

### Erro "Authentication":
- ✅ Faça logout e login novamente
- ✅ Verifique se as variáveis de ambiente estão corretas

### Erro "File too large":
- ✅ Aumente o limite de tamanho no bucket
- ✅ Comprima a imagem antes do upload 