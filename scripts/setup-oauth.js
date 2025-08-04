#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

console.log('🔐 Configuração OAuth - Nexus Reports\n');

// Verificar se .env.local existe
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('❌ Arquivo .env.local não encontrado!');
  console.log('📝 Crie o arquivo .env.local na raiz do projeto');
  process.exit(1);
}

// Ler .env.local
const envContent = fs.readFileSync(envPath, 'utf8');
const envLines = envContent.split('\n');

console.log('📋 Status das Configurações OAuth:\n');

const platforms = [
  { name: 'Google Ads', clientId: 'NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID', secret: 'GOOGLE_ADS_CLIENT_SECRET' },
  { name: 'Meta Ads', clientId: 'NEXT_PUBLIC_META_ADS_CLIENT_ID', secret: 'META_ADS_CLIENT_SECRET' },
  { name: 'Google Analytics', clientId: 'NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID', secret: 'GOOGLE_ANALYTICS_CLIENT_SECRET' },
  { name: 'TikTok Ads', clientId: 'NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID', secret: 'TIKTOK_ADS_CLIENT_SECRET' },
  { name: 'LinkedIn Ads', clientId: 'NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID', secret: 'LINKEDIN_ADS_CLIENT_SECRET' },
  { name: 'Bing Ads', clientId: 'NEXT_PUBLIC_BING_ADS_CLIENT_ID', secret: 'BING_ADS_CLIENT_SECRET' },
  { name: 'Instagram', clientId: 'NEXT_PUBLIC_INSTAGRAM_CLIENT_ID', secret: 'INSTAGRAM_CLIENT_SECRET' },
  { name: 'Facebook', clientId: 'NEXT_PUBLIC_FACEBOOK_CLIENT_ID', secret: 'FACEBOOK_CLIENT_SECRET' },
  { name: 'LinkedIn', clientId: 'NEXT_PUBLIC_LINKEDIN_CLIENT_ID', secret: 'LINKEDIN_CLIENT_SECRET' },
  { name: 'YouTube', clientId: 'NEXT_PUBLIC_YOUTUBE_CLIENT_ID', secret: 'YOUTUBE_CLIENT_SECRET' },
  { name: 'Twitter', clientId: 'NEXT_PUBLIC_TWITTER_CLIENT_ID', secret: 'TWITTER_CLIENT_SECRET' },
  { name: 'Pinterest', clientId: 'NEXT_PUBLIC_PINTEREST_CLIENT_ID', secret: 'PINTEREST_CLIENT_SECRET' },
  { name: 'Google Search Console', clientId: 'NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_CLIENT_ID', secret: 'GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET' },
  { name: 'Google Tag Manager', clientId: 'NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CLIENT_ID', secret: 'GOOGLE_TAG_MANAGER_CLIENT_SECRET' }
];

let configuredCount = 0;
let totalCount = platforms.length;

platforms.forEach(platform => {
  const hasClientId = envLines.some(line => line.startsWith(`${platform.clientId}=`));
  const hasSecret = envLines.some(line => line.startsWith(`${platform.secret}=`));
  
  if (hasClientId && hasSecret) {
    console.log(`✅ ${platform.name}: Configurado`);
    configuredCount++;
  } else {
    console.log(`❌ ${platform.name}: Não configurado`);
    if (!hasClientId) console.log(`   ${platform.clientId}: ❌`);
    if (!hasSecret) console.log(`   ${platform.secret}: ❌`);
  }
});

console.log(`\n📊 Resumo: ${configuredCount}/${totalCount} plataformas configuradas`);

if (configuredCount === 0) {
  console.log('\n🚀 Próximos passos:');
  console.log('1. Configure pelo menos Google Analytics primeiro');
  console.log('2. Siga o guia em GOOGLE_ANALYTICS_SETUP.md');
  console.log('3. Adicione as variáveis ao .env.local');
  console.log('4. Reinicie o servidor: npm run dev');
} else if (configuredCount < 3) {
  console.log('\n🎯 Recomendação:');
  console.log('Configure mais plataformas para ter uma experiência completa');
  console.log('Prioridade: Google Analytics > TikTok Ads > LinkedIn Ads');
} else {
  console.log('\n🎉 Excelente! Sistema bem configurado');
  console.log('Teste as integrações na página de configurações');
}

console.log('\n📚 Documentação:');
console.log('- GOOGLE_ANALYTICS_SETUP.md');
console.log('- PLATFORM_SETUP_GUIDES.md');
console.log('- OAUTH_SETUP.md'); 