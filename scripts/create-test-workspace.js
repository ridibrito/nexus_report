#!/usr/bin/env node

/**
 * Script para criar workspace de teste
 * Uso: node scripts/create-test-workspace.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function createTestWorkspace() {
  console.log('🔧 Criando workspace de teste...\n');

  try {
    // Criar workspace de teste
    const testWorkspace = {
      name: 'coruss consultoria',
      email: 'contato@coruss.com.br',
      phone: '(11) 99999-9999',
      website: 'https://coruss.com.br',
      industry: 'Consultoria',
      user_id: '550e8400-e29b-41d4-a716-446655440000' // UUID válido para teste
    };

    const { data, error } = await supabase
      .from('workspaces')
      .insert([{
        name: 'coruss consultoria',
        email: 'contato@coruss.com.br',
        phone: '(11) 99999-9999',
        website: 'https://coruss.com.br',
        industry: 'Consultoria'
      }])
      .select()
      .single();

    if (error) {
      console.log('❌ Erro ao criar workspace:', error.message);
      
      // Se der erro de RLS, tentar sem user_id
      if (error.message.includes('RLS')) {
        console.log('🔄 Tentando sem user_id...');
        const { data: data2, error: error2 } = await supabase
          .from('workspaces')
          .insert([{
            name: 'coruss consultoria',
            email: 'contato@coruss.com.br',
            phone: '(11) 99999-9999',
            website: 'https://coruss.com.br',
            industry: 'Consultoria'
          }])
          .select()
          .single();

        if (error2) {
          console.log('❌ Erro ao criar workspace (sem user_id):', error2.message);
        } else {
          console.log('✅ Workspace criado com sucesso:', data2);
        }
      }
    } else {
      console.log('✅ Workspace criado com sucesso:', data);
    }

  } catch (error) {
    console.error('❌ Erro geral:', error);
  }
}

createTestWorkspace(); 