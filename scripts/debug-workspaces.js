#!/usr/bin/env node

/**
 * Script para debugar workspaces no banco de dados
 * Uso: node scripts/debug-workspaces.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function debugWorkspaces() {
  console.log('🔍 Debugando Workspaces no Banco de Dados\n');

  try {
    // 1. Verificar se há usuários
    const { data: users, error: usersError } = await supabase.auth.getUser();
    console.log('👤 Usuário atual:', users?.user?.id || 'Não autenticado');
    
    if (usersError) {
      console.log('❌ Erro ao buscar usuário:', usersError.message);
    }

    // 2. Buscar todos os workspaces (sem filtrar por usuário para debug)
    const { data: workspaces, error: workspacesError } = await supabase
      .from('workspaces')
      .select('*')
      .order('created_at', { ascending: false });

    if (workspacesError) {
      console.log('❌ Erro ao buscar workspaces:', workspacesError.message);
      return;
    }

    console.log('📊 Workspaces encontrados:', workspaces?.length || 0);
    
    if (workspaces && workspaces.length > 0) {
      workspaces.forEach((workspace, index) => {
        console.log(`\n🏢 Workspace ${index + 1}:`);
        console.log(`   ID: ${workspace.id}`);
        console.log(`   Nome: ${workspace.name}`);
        console.log(`   Email: ${workspace.email}`);
        console.log(`   User ID: ${workspace.user_id}`);
        console.log(`   Criado em: ${workspace.created_at}`);
      });
    } else {
      console.log('❌ Nenhum workspace encontrado');
    }

    // 3. Buscar integrações
    const { data: integrations, error: integrationsError } = await supabase
      .from('workspace_integrations')
      .select('*');

    if (integrationsError) {
      console.log('❌ Erro ao buscar integrações:', integrationsError.message);
    } else {
      console.log(`\n🔗 Integrações encontradas: ${integrations?.length || 0}`);
      
      if (integrations && integrations.length > 0) {
        integrations.forEach((integration, index) => {
          console.log(`\n🔗 Integração ${index + 1}:`);
          console.log(`   ID: ${integration.id}`);
          console.log(`   Workspace ID: ${integration.workspace_id}`);
          console.log(`   Plataforma: ${integration.platform}`);
          console.log(`   Status: ${integration.status}`);
        });
      }
    }

    // 4. Verificar estrutura da tabela workspaces
    console.log('\n📋 Estrutura da tabela workspaces:');
    const { data: columns, error: columnsError } = await supabase
      .from('workspaces')
      .select('*')
      .limit(1);

    if (columns && columns.length > 0) {
      const sample = columns[0];
      console.log('   Colunas disponíveis:', Object.keys(sample));
    }

  } catch (error) {
    console.error('❌ Erro geral:', error);
  }
}

debugWorkspaces(); 