// Script de debug para identificar problemas específicos do Storage
// Execute este script no console do navegador na página de perfil

async function debugStorage() {
  console.log('🔍 Debug detalhado do Storage...');
  
  try {
    // 1. Verificar configuração do Supabase
    console.log('1. Verificando configuração do Supabase...');
    console.log('URL:', supabase.supabaseUrl);
    console.log('Anon Key:', supabase.supabaseKey ? 'Configurado' : 'Não configurado');
    
    // 2. Verificar autenticação
    console.log('2. Verificando autenticação...');
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError) {
      console.error('❌ Erro de autenticação:', authError);
      return;
    }
    
    if (!user) {
      console.error('❌ Usuário não autenticado');
      return;
    }
    
    console.log('✅ Usuário autenticado:', user.email);
    console.log('ID do usuário:', user.id);
    
    // 3. Listar buckets
    console.log('3. Listando buckets...');
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (bucketsError) {
      console.error('❌ Erro ao listar buckets:', bucketsError);
      return;
    }
    
    console.log('📋 Buckets encontrados:', buckets.map(b => ({
      name: b.name,
      public: b.public,
      file_size_limit: b.file_size_limit,
      allowed_mime_types: b.allowed_mime_types
    })));
    
    const avatarsBucket = buckets.find(b => b.name === 'avatars');
    if (!avatarsBucket) {
      console.error('❌ Bucket "avatars" não encontrado!');
      return;
    }
    
    console.log('✅ Bucket "avatars" encontrado!');
    console.log('Configuração:', {
      name: avatarsBucket.name,
      public: avatarsBucket.public,
      file_size_limit: avatarsBucket.file_size_limit,
      allowed_mime_types: avatarsBucket.allowed_mime_types
    });
    
    // 4. Verificar políticas
    console.log('4. Verificando políticas de storage...');
    try {
      const { data: policies, error: policiesError } = await supabase
        .from('pg_policies')
        .select('*')
        .eq('tablename', 'objects');
      
      if (policiesError) {
        console.log('⚠️ Não foi possível verificar políticas via SQL:', policiesError.message);
      } else {
        console.log('📋 Políticas encontradas:', policies);
      }
    } catch (e) {
      console.log('⚠️ Erro ao verificar políticas:', e.message);
    }
    
    // 5. Testar upload simples
    console.log('5. Testando upload simples...');
    const testFile = new File(['test content'], 'test.txt', { type: 'text/plain' });
    const testFileName = `test-${Date.now()}.txt`;
    
    console.log('Arquivo de teste:', {
      name: testFile.name,
      size: testFile.size,
      type: testFile.type
    });
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(testFileName, testFile, {
        cacheControl: '3600',
        upsert: false
      });
    
    if (uploadError) {
      console.error('❌ Erro no upload de teste:', uploadError);
      console.error('Detalhes do erro:', {
        message: uploadError.message,
        status: uploadError.status,
        statusText: uploadError.statusText,
        details: uploadError.details
      });
      return;
    }
    
    console.log('✅ Upload de teste bem-sucedido!');
    console.log('Dados do upload:', uploadData);
    
    // 6. Testar URL pública
    console.log('6. Testando URL pública...');
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(testFileName);
    
    console.log('✅ URL pública:', publicUrl);
    
    // 7. Limpar arquivo de teste
    console.log('7. Limpando arquivo de teste...');
    const { error: deleteError } = await supabase.storage
      .from('avatars')
      .remove([testFileName]);
    
    if (deleteError) {
      console.error('⚠️ Erro ao deletar arquivo de teste:', deleteError);
    } else {
      console.log('✅ Arquivo de teste removido!');
    }
    
    console.log('🎉 Debug concluído! Storage parece estar funcionando.');
    
  } catch (error) {
    console.error('❌ Erro geral no debug:', error);
    console.error('Stack trace:', error.stack);
  }
}

// Executar debug
debugStorage(); 