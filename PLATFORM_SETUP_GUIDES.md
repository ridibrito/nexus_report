# 🔐 Guias de Configuração OAuth - Plataformas

## 🎯 Prioridade Alta (Configurar Primeiro)

### 1. Google Analytics
- **Arquivo**: `GOOGLE_ANALYTICS_SETUP.md`
- **Status**: ❌ Não configurado
- **Importância**: Alta - Analytics essencial

### 2. TikTok Ads
- **URL**: https://ads.tiktok.com/
- **Passos**:
  1. Acesse TikTok for Business
  2. Crie um app no TikTok for Developers
  3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/tiktok-ads`
  4. Adicione ao .env.local:
     ```bash
     NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID=seu_client_id
     TIKTOK_ADS_CLIENT_SECRET=seu_client_secret
     ```

### 3. LinkedIn Ads
- **URL**: https://www.linkedin.com/developers/
- **Passos**:
  1. Acesse LinkedIn Developers
  2. Crie um novo app
  3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/linkedin-ads`
  4. Adicione ao .env.local:
     ```bash
     NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID=seu_client_id
     LINKEDIN_ADS_CLIENT_SECRET=seu_client_secret
     ```

## 🎯 Prioridade Média

### 4. Bing Ads
- **URL**: https://portal.azure.com/
- **Passos**:
  1. Acesse Microsoft Azure
  2. Registre um novo aplicativo
  3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/bing-ads`
  4. Adicione ao .env.local:
     ```bash
     NEXT_PUBLIC_BING_ADS_CLIENT_ID=seu_client_id
     BING_ADS_CLIENT_SECRET=seu_client_secret
     ```

### 5. YouTube
- **URL**: https://console.cloud.google.com/
- **Passos**:
  1. Use o mesmo projeto do Google Analytics
  2. Ative a API do YouTube Data v3
  3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/youtube`
  4. Adicione ao .env.local:
     ```bash
     NEXT_PUBLIC_YOUTUBE_CLIENT_ID=seu_client_id
     YOUTUBE_CLIENT_SECRET=seu_client_secret
     ```

## 🎯 Prioridade Baixa (Opcional)

### 6. Twitter/X
- **URL**: https://developer.twitter.com/
- **Status**: Requer aprovação da API

### 7. Pinterest
- **URL**: https://developers.pinterest.com/
- **Status**: Requer aprovação da API

### 8. Google Search Console
- **URL**: https://console.cloud.google.com/
- **Passos**: Similar ao Google Analytics

### 9. Google Tag Manager
- **URL**: https://console.cloud.google.com/
- **Passos**: Similar ao Google Analytics

## 🚀 Ordem Recomendada de Configuração

1. **Google Analytics** (Mais importante)
2. **TikTok Ads** (Tendência atual)
3. **LinkedIn Ads** (B2B)
4. **Bing Ads** (Busca alternativa)
5. **YouTube** (Conteúdo)
6. **Outras** (Opcional)

## ⚡ Dica Rápida

Para testar rapidamente, configure apenas **Google Analytics** primeiro:

```bash
# Adicione apenas estas duas linhas ao .env.local
NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID=seu_client_id_aqui
GOOGLE_ANALYTICS_CLIENT_SECRET=seu_client_secret_aqui
```

Depois reinicie o servidor e teste na página de configurações! 