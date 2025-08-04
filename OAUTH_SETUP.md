# 🔐 Configuração OAuth - Nexus Reports

Este guia explica como configurar as integrações OAuth para todas as plataformas suportadas.

## 📋 Variáveis de Ambiente Necessárias

Adicione as seguintes variáveis ao seu arquivo `.env.local`:

```bash
# =====================================================
# CONFIGURAÇÕES SUPABASE
# =====================================================
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase

# =====================================================
# CONFIGURAÇÕES DA APLICAÇÃO
# =====================================================
NEXT_PUBLIC_APP_URL=http://localhost:3000

# =====================================================
# CONFIGURAÇÕES OAUTH - GOOGLE ADS
# =====================================================
NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID=seu_google_ads_client_id
GOOGLE_ADS_CLIENT_SECRET=seu_google_ads_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - META ADS (FACEBOOK)
# =====================================================
NEXT_PUBLIC_META_ADS_CLIENT_ID=seu_meta_ads_client_id
META_ADS_CLIENT_SECRET=seu_meta_ads_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - GOOGLE ANALYTICS
# =====================================================
NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID=seu_google_analytics_client_id
GOOGLE_ANALYTICS_CLIENT_SECRET=seu_google_analytics_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - TIKTOK ADS
# =====================================================
NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID=seu_tiktok_ads_client_id
TIKTOK_ADS_CLIENT_SECRET=seu_tiktok_ads_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - LINKEDIN ADS
# =====================================================
NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID=seu_linkedin_ads_client_id
LINKEDIN_ADS_CLIENT_SECRET=seu_linkedin_ads_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - BING ADS
# =====================================================
NEXT_PUBLIC_BING_ADS_CLIENT_ID=seu_bing_ads_client_id
BING_ADS_CLIENT_SECRET=seu_bing_ads_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - REDES SOCIAIS
# =====================================================
NEXT_PUBLIC_INSTAGRAM_CLIENT_ID=seu_instagram_client_id
INSTAGRAM_CLIENT_SECRET=seu_instagram_client_secret

NEXT_PUBLIC_FACEBOOK_CLIENT_ID=seu_facebook_client_id
FACEBOOK_CLIENT_SECRET=seu_facebook_client_secret

NEXT_PUBLIC_LINKEDIN_CLIENT_ID=seu_linkedin_client_id
LINKEDIN_CLIENT_SECRET=seu_linkedin_client_secret

NEXT_PUBLIC_YOUTUBE_CLIENT_ID=seu_youtube_client_id
YOUTUBE_CLIENT_SECRET=seu_youtube_client_secret

NEXT_PUBLIC_TWITTER_CLIENT_ID=seu_twitter_client_id
TWITTER_CLIENT_SECRET=seu_twitter_client_secret

NEXT_PUBLIC_PINTEREST_CLIENT_ID=seu_pinterest_client_id
PINTEREST_CLIENT_SECRET=seu_pinterest_client_secret

# =====================================================
# CONFIGURAÇÕES OAUTH - ANALYTICS E SEO
# =====================================================
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_CLIENT_ID=seu_google_search_console_client_id
GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET=seu_google_search_console_client_secret

NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CLIENT_ID=seu_google_tag_manager_client_id
GOOGLE_TAG_MANAGER_CLIENT_SECRET=seu_google_tag_manager_client_secret
```

## 🚀 Como Obter as Credenciais OAuth

### Google Ads
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API do Google Ads
4. Vá para "Credenciais" > "Criar credenciais" > "ID do cliente OAuth 2.0"
5. Configure as URIs de redirecionamento: `http://localhost:3000/api/auth/callback/google-ads`

### Meta Ads (Facebook)
1. Acesse [Facebook Developers](https://developers.facebook.com/)
2. Crie um novo app
3. Adicione o produto "Facebook Login"
4. Configure as URIs de redirecionamento: `http://localhost:3000/api/auth/callback/meta-ads`

### Google Analytics
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Ative a API do Google Analytics
3. Configure as URIs de redirecionamento: `http://localhost:3000/api/auth/callback/google-analytics`

### TikTok Ads
1. Acesse [TikTok for Business](https://ads.tiktok.com/)
2. Crie um app no TikTok for Developers
3. Configure as URIs de redirecionamento: `http://localhost:3000/api/auth/callback/tiktok-ads`

### LinkedIn Ads
1. Acesse [LinkedIn Developers](https://www.linkedin.com/developers/)
2. Crie um novo app
3. Configure as URIs de redirecionamento: `http://localhost:3000/api/auth/callback/linkedin-ads`

### Bing Ads
1. Acesse [Microsoft Azure](https://portal.azure.com/)
2. Registre um novo aplicativo
3. Configure as URIs de redirecionamento: `http://localhost:3000/api/auth/callback/bing-ads`

## 🔧 Configuração Temporária para Testes

Para testar o sistema sem configurar todas as plataformas, você pode:

1. **Configurar apenas uma plataforma** (ex: Google Ads)
2. **Usar valores temporários** para as outras plataformas
3. **Implementar modo de desenvolvimento** que simula as integrações

## ⚠️ Importante

- **Nunca commite** o arquivo `.env.local` no repositório
- **Mantenha as chaves secretas** seguras
- **Configure as URIs de redirecionamento** corretamente em cada plataforma
- **Teste em ambiente de desenvolvimento** antes de usar em produção

## 🐛 Solução de Problemas

### Erro: "Configuração OAuth não encontrada"
- Verifique se a variável de ambiente está definida
- Reinicie o servidor após adicionar as variáveis
- Verifique se o nome da variável está correto

### Erro: "Redirect URI mismatch"
- Configure a URI de redirecionamento correta na plataforma
- Verifique se `NEXT_PUBLIC_APP_URL` está definida corretamente

### Erro: "Invalid client_id"
- Verifique se o Client ID está correto
- Confirme se o app está ativo na plataforma 