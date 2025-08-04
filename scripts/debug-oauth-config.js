#!/usr/bin/env node

require('dotenv').config({ path: '.env.local' });

console.log('🔍 Debug OAuth Configurações\n');

const platforms = [
  { name: 'Google Ads', clientId: 'NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID', secret: 'GOOGLE_ADS_CLIENT_SECRET' },
  { name: 'Meta Ads', clientId: 'NEXT_PUBLIC_META_ADS_CLIENT_ID', secret: 'META_ADS_CLIENT_SECRET' },
  { name: 'Google Analytics', clientId: 'NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID', secret: 'GOOGLE_ANALYTICS_CLIENT_SECRET' },
  { name: 'TikTok Ads', clientId: 'NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID', secret: 'TIKTOK_ADS_CLIENT_SECRET' },
  { name: 'LinkedIn Ads', clientId: 'NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID', secret: 'LINKEDIN_ADS_CLIENT_SECRET' },
  { name: 'Bing Ads', clientId: 'NEXT_PUBLIC_BING_ADS_CLIENT_ID', secret: 'BING_ADS_CLIENT_SECRET' }
];

console.log('📋 Verificando configurações OAuth:\n');

platforms.forEach(platform => {
  const clientIdValue = process.env[platform.clientId];
  const secretValue = process.env[platform.secret];
  
  console.log(`🔍 ${platform.name}:`);
  console.log(`   ${platform.clientId}: ${clientIdValue ? '✅ Definido' : '❌ Não definido'}`);
  console.log(`   ${platform.secret}: ${secretValue ? '✅ Definido' : '❌ Não definido'}`);
  
  if (clientIdValue && secretValue) {
    console.log(`   Status: ✅ Configurado`);
    console.log(`   Client ID: ${clientIdValue.substring(0, 10)}...`);
    console.log(`   Secret: ${secretValue.substring(0, 10)}...`);
  } else {
    console.log(`   Status: ❌ Não configurado`);
  }
  console.log('');
});

console.log('🔧 Configurações do Sistema:');
console.log(`   NODE_ENV: ${process.env.NODE_ENV}`);
console.log(`   NEXT_PUBLIC_APP_URL: ${process.env.NEXT_PUBLIC_APP_URL}`);
console.log('');

console.log('💡 Para forçar OAuth real:');
console.log('1. Certifique-se de que as variáveis estão definidas no .env.local');
console.log('2. Reinicie o servidor: npm run dev');
console.log('3. Teste na página de configurações'); 