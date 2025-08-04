#!/usr/bin/env node

/**
 * Script para verificar configurações OAuth
 * Uso: node scripts/check-oauth-config.js
 */

const fs = require('fs');
const path = require('path');

// Carregar variáveis de ambiente
require('dotenv').config({ path: '.env.local' });

const platforms = [
  'google-ads',
  'meta-ads',
  'google-analytics',
  'tiktok-ads',
  'linkedin-ads',
  'bing-ads',
  'instagram',
  'facebook',
  'linkedin',
  'youtube',
  'twitter',
  'pinterest',
  'google-search-console',
  'google-tag-manager'
];

console.log('🔐 Verificando Configurações OAuth\n');

let totalConfigured = 0;
let totalMissing = 0;

platforms.forEach(platform => {
  const clientIdKey = `NEXT_PUBLIC_${platform.toUpperCase().replace('-', '_')}_CLIENT_ID`;
  const clientSecretKey = `${platform.toUpperCase().replace('-', '_')}_CLIENT_SECRET`;
  
  const clientId = process.env[clientIdKey];
  const clientSecret = process.env[clientSecretKey];
  
  if (clientId && clientSecret) {
    console.log(`✅ ${platform}: Configurado`);
    totalConfigured++;
  } else {
    console.log(`❌ ${platform}: Não configurado`);
    console.log(`   ${clientIdKey}: ${clientId ? '✅' : '❌'}`);
    console.log(`   ${clientSecretKey}: ${clientSecret ? '✅' : '❌'}`);
    totalMissing++;
  }
});

console.log('\n📊 Resumo:');
console.log(`✅ Configuradas: ${totalConfigured}`);
console.log(`❌ Faltando: ${totalMissing}`);
console.log(`📈 Total: ${platforms.length}`);

if (totalConfigured === 0) {
  console.log('\n⚠️  Nenhuma plataforma configurada!');
  console.log('📝 Configure pelo menos uma plataforma para usar OAuth real.');
  console.log('🎭 O sistema funcionará em modo de desenvolvimento.');
} else if (totalConfigured === platforms.length) {
  console.log('\n🎉 Todas as plataformas configuradas!');
  console.log('🚀 OAuth real ativo para todas as integrações.');
} else {
  console.log('\n🔧 Configuração parcial:');
  console.log('✅ Plataformas configuradas usarão OAuth real');
  console.log('🎭 Plataformas não configuradas usarão modo de desenvolvimento');
}

console.log('\n📋 Próximos passos:');
console.log('1. Configure as variáveis de ambiente no .env.local');
console.log('2. Reinicie o servidor: npm run dev');
console.log('3. Teste as integrações na página de configurações'); 