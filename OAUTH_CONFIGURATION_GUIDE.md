# 🔐 Guia Completo de Configuração OAuth - Nexus Reports

## 📋 Passo 1: Criar arquivo .env.local

Crie um arquivo `.env.local` na raiz do projeto com o seguinte conteúdo:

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
NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID=
GOOGLE_ADS_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - META ADS (FACEBOOK)
# =====================================================
NEXT_PUBLIC_META_ADS_CLIENT_ID=
META_ADS_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - GOOGLE ANALYTICS
# =====================================================
NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID=
GOOGLE_ANALYTICS_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - TIKTOK ADS
# =====================================================
NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID=
TIKTOK_ADS_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - LINKEDIN ADS
# =====================================================
NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID=
LINKEDIN_ADS_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - BING ADS
# =====================================================
NEXT_PUBLIC_BING_ADS_CLIENT_ID=
BING_ADS_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - REDES SOCIAIS
# =====================================================
NEXT_PUBLIC_INSTAGRAM_CLIENT_ID=
INSTAGRAM_CLIENT_SECRET=

NEXT_PUBLIC_FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

NEXT_PUBLIC_LINKEDIN_CLIENT_ID=
LINKEDIN_CLIENT_SECRET=

NEXT_PUBLIC_YOUTUBE_CLIENT_ID=
YOUTUBE_CLIENT_SECRET=

NEXT_PUBLIC_TWITTER_CLIENT_ID=
TWITTER_CLIENT_SECRET=

NEXT_PUBLIC_PINTEREST_CLIENT_ID=
PINTEREST_CLIENT_SECRET=

# =====================================================
# CONFIGURAÇÕES OAUTH - ANALYTICS E SEO
# =====================================================
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_CLIENT_ID=
GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET=

NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CLIENT_ID=
GOOGLE_TAG_MANAGER_CLIENT_SECRET=
```

## 🚀 Passo 2: Configurar Google Ads OAuth

### 2.1 Acessar Google Cloud Console
1. Vá para [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative as seguintes APIs:
   - Google Ads API
   - Google Analytics API (se for usar)

### 2.2 Criar Credenciais OAuth
1. Vá para "APIs e Serviços" > "Credenciais"
2. Clique em "Criar Credenciais" > "ID do cliente OAuth 2.0"
3. Configure:
   - **Tipo de aplicativo:** Aplicativo da Web
   - **Nome:** Nexus Reports
   - **URIs de redirecionamento autorizados:**
     ```
     http://localhost:3000/api/auth/callback/google-ads
     http://localhost:3000/api/auth/callback/google-analytics
     ```

### 2.3 Copiar Credenciais
1. Copie o **Client ID** e cole em `NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID`
2. Copie o **Client Secret** e cole em `GOOGLE_ADS_CLIENT_SECRET`

## 📘 Passo 3: Configurar Meta Ads (Facebook) OAuth

### 3.1 Acessar Facebook Developers
1. Vá para [Facebook Developers](https://developers.facebook.com/)
2. Crie um novo app ou use um existente
3. Adicione o produto "Facebook Login"

### 3.2 Configurar OAuth
1. Vá para "Facebook Login" > "Configurações"
2. Adicione as URIs de redirecionamento:
   ```
   http://localhost:3000/api/auth/callback/meta-ads
   http://localhost:3000/api/auth/callback/facebook
   http://localhost:3000/api/auth/callback/instagram
   ```

### 3.3 Copiar Credenciais
1. Copie o **App ID** e cole em `NEXT_PUBLIC_META_ADS_CLIENT_ID`
2. Copie o **App Secret** e cole em `META_ADS_CLIENT_SECRET`

## 🔧 Passo 4: Configurar Outras Plataformas

### TikTok Ads
1. Acesse [TikTok for Business](https://ads.tiktok.com/)
2. Crie um app no TikTok for Developers
3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/tiktok-ads`

### LinkedIn Ads
1. Acesse [LinkedIn Developers](https://www.linkedin.com/developers/)
2. Crie um novo app
3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/linkedin-ads`

### Bing Ads
1. Acesse [Microsoft Azure](https://portal.azure.com/)
2. Registre um novo aplicativo
3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/bing-ads`

## ⚙️ Passo 5: Atualizar IntegrationService

Vou atualizar o `IntegrationService` para usar as configurações reais:
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
search_replace