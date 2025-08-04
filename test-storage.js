// Script de teste para verificar configuração do Storage
// Execute este script no console do navegador na página de perfil

async function testStorage() {
  console.log('🧪 Testando configuração do Storage...');
  
  try {
    // 1. Verificar se o bucket existe
    console.log('1. Verificando bucket "avatars"...');
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ Erro ao listar buckets:', bucketsError);
      return;
    }
    
    const avatarsBucket = buckets.find(bucket => bucket.name === 'avatars');
    if (!avatarsBucket) {
      console.error('❌ Bucket "avatars" não encontrado!');
      console.log('📋 Buckets disponíveis:', buckets.map(b => b.name));
      return;
    }
    
    console.log('✅ Bucket "avatars" encontrado!');
    console.log('📋 Configuração do bucket:', {
      name: avatarsBucket.name,
      public: avatarsBucket.public,
      file_size_limit: avatarsBucket.file_size_limit,
      allowed_mime_types: avatarsBucket.allowed_mime_types
    });
    
    // 2. Verificar se o usuário está autenticado
    console.log('2. Verificando autenticação...');
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('❌ Usuário não autenticado:', authError);
      return;
    }
    
    console.log('✅ Usuário autenticado:', user.email);
    
    // 3. Testar upload de arquivo pequeno
    console.log('3. Testando upload...');
    const testFile = new File(['test'], 'test.txt', { type: 'text/plain' });
    const fileName = `${user.id}-test-${Date.now()}.txt`;
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, testFile);
    
    if (uploadError) {
      console.error('❌ Erro no upload:', uploadError);
      return;
    }
    
    console.log('✅ Upload bem-sucedido!');
    console.log('📋 Dados do upload:', uploadData);
    
    // 4. Testar obtenção de URL pública
    console.log('4. Testando URL pública...');
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);
    
    console.log('✅ URL pública gerada:', publicUrl);
    
    // 5. Limpar arquivo de teste
    console.log('5. Limpando arquivo de teste...');
    const { error: deleteError } = await supabase.storage
      .from('avatars')
      .remove([fileName]);
    
    if (deleteError) {
      console.error('⚠️ Erro ao deletar arquivo de teste:', deleteError);
    } else {
      console.log('✅ Arquivo de teste removido!');
    }
    
    console.log('🎉 Todos os testes passaram! O storage está configurado corretamente.');
    
  } catch (error) {
    console.error('❌ Erro geral no teste:', error);
  }
}

// Executar teste
testStorage(); 