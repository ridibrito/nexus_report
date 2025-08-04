#!/usr/bin/env node

/**
 * Script para testar criação de integrações
 * Uso: node scripts/test-integration-creation.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function testIntegrationCreation() {
  console.log('🧪 Testando criação de integrações...\n');

  try {
    // 1. Verificar workspaces existentes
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
      const workspace = workspaces[0];
      console.log('🏢 Usando workspace:', workspace.name, 'ID:', workspace.id);

      // 2. Tentar criar uma integração
      const integrationData = {
        workspace_id: workspace.id,
        platform: 'google-ads',
        status: 'disconnected',
        config: {},
        sync_frequency: 'daily'
      };

      console.log('🔧 Tentando criar integração:', integrationData);

      const { data: integration, error: integrationError } = await supabase
        .from('workspace_integrations')
        .insert([integrationData])
        .select()
        .single();

      if (integrationError) {
        console.log('❌ Erro ao criar integração:', integrationError.message);
        
        // Verificar estrutura da tabela
        console.log('\n📋 Verificando estrutura da tabela workspace_integrations...');
        const { data: sample, error: sampleError } = await supabase
          .from('workspace_integrations')
          .select('*')
          .limit(1);

        if (sampleError) {
          console.log('❌ Erro ao verificar estrutura:', sampleError.message);
        } else {
          console.log('✅ Tabela existe, estrutura:', sample && sample.length > 0 ? Object.keys(sample[0]) : 'Nenhum registro');
        }
      } else {
        console.log('✅ Integração criada com sucesso:', integration);
      }

      // 3. Verificar integrações existentes
      const { data: integrations, error: integrationsError } = await supabase
        .from('workspace_integrations')
        .select('*')
        .eq('workspace_id', workspace.id);

      if (integrationsError) {
        console.log('❌ Erro ao buscar integrações:', integrationsError.message);
      } else {
        console.log(`\n🔗 Integrações para ${workspace.name}:`, integrations?.length || 0);
        integrations?.forEach((integration, index) => {
          console.log(`   ${index + 1}. ${integration.platform} - ${integration.status}`);
        });
      }
    } else {
      console.log('❌ Nenhum workspace encontrado para testar');
    }

  } catch (error) {
    console.error('❌ Erro geral:', error);
  }
}

testIntegrationCreation(); 