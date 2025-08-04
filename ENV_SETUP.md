# Configuração de Variáveis de Ambiente - Nexus Reports

## Variáveis Obrigatórias

### Supabase
```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

### URL da Aplicação
```env
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

## Variáveis para Integrações OAuth

### Google Ads
```env
NEXT_PUBLIC_GOOGLE_ADS_CLIENT_ID=seu_client_id_google_ads
GOOGLE_ADS_CLIENT_SECRET=seu_client_secret_google_ads
```

### Meta Ads (Facebook/Instagram)
```env
NEXT_PUBLIC_META_ADS_CLIENT_ID=seu_client_id_meta_ads
META_ADS_CLIENT_SECRET=seu_client_secret_meta_ads
```

### Google Analytics
```env
NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID=seu_client_id_google_analytics
GOOGLE_ANALYTICS_CLIENT_SECRET=seu_client_secret_google_analytics
```

### TikTok Ads
```env
NEXT_PUBLIC_TIKTOK_ADS_CLIENT_ID=seu_client_id_tiktok_ads
TIKTOK_ADS_CLIENT_SECRET=seu_client_secret_tiktok_ads
```

### LinkedIn Ads
```env
NEXT_PUBLIC_LINKEDIN_ADS_CLIENT_ID=seu_client_id_linkedin_ads
LINKEDIN_ADS_CLIENT_SECRET=seu_client_secret_linkedin_ads
```

### Bing Ads
```env
NEXT_PUBLIC_BING_ADS_CLIENT_ID=seu_client_id_bing_ads
BING_ADS_CLIENT_SECRET=seu_client_secret_bing_ads
```

### Instagram (Orgânico)
```env
NEXT_PUBLIC_INSTAGRAM_CLIENT_ID=seu_client_id_instagram
INSTAGRAM_CLIENT_SECRET=seu_client_secret_instagram
```

### Facebook (Orgânico)
```env
NEXT_PUBLIC_FACEBOOK_CLIENT_ID=seu_client_id_facebook
FACEBOOK_CLIENT_SECRET=seu_client_secret_facebook
```

### LinkedIn (Orgânico)
```env
NEXT_PUBLIC_LINKEDIN_CLIENT_ID=seu_client_id_linkedin
LINKEDIN_CLIENT_SECRET=seu_client_secret_linkedin
```

### YouTube
```env
NEXT_PUBLIC_YOUTUBE_CLIENT_ID=seu_client_id_youtube
YOUTUBE_CLIENT_SECRET=seu_client_secret_youtube
```

### Twitter/X
```env
NEXT_PUBLIC_TWITTER_CLIENT_ID=seu_client_id_twitter
TWITTER_CLIENT_SECRET=seu_client_secret_twitter
```

### Pinterest
```env
NEXT_PUBLIC_PINTEREST_CLIENT_ID=seu_client_id_pinterest
PINTEREST_CLIENT_SECRET=seu_client_secret_pinterest
```

### Google Search Console
```env
NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE_CLIENT_ID=seu_client_id_google_search_console
GOOGLE_SEARCH_CONSOLE_CLIENT_SECRET=seu_client_secret_google_search_console
```

### Google Tag Manager
```env
NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CLIENT_ID=seu_client_id_google_tag_manager
GOOGLE_TAG_MANAGER_CLIENT_SECRET=seu_client_secret_google_tag_manager
```

## Como Configurar

1. **Crie um arquivo `.env.local` na raiz do projeto**
2. **Adicione as variáveis obrigatórias primeiro:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
   NEXT_PUBLIC_APP_URL=http://localhost:3001
   ```

3. **Adicione as variáveis das plataformas que você quer integrar**

4. **Reinicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

## URLs de Callback Configuradas

Todas as integrações estão configuradas para usar as seguintes URLs de callback:

- Google Ads: `http://localhost:3001/api/auth/callback/google-ads`
- Meta Ads: `http://localhost:3001/api/auth/callback/meta-ads`
- Google Analytics: `http://localhost:3001/api/auth/callback/google-analytics`
- TikTok Ads: `http://localhost:3001/api/auth/callback/tiktok-ads`
- LinkedIn Ads: `http://localhost:3001/api/auth/callback/linkedin-ads`
- Bing Ads: `http://localhost:3001/api/auth/callback/bing-ads`
- Instagram: `http://localhost:3001/api/auth/callback/instagram`
- Facebook: `http://localhost:3001/api/auth/callback/facebook`
- LinkedIn: `http://localhost:3001/api/auth/callback/linkedin`
- YouTube: `http://localhost:3001/api/auth/callback/youtube`
- Twitter: `http://localhost:3001/api/auth/callback/twitter`
- Pinterest: `http://localhost:3001/api/auth/callback/pinterest`
- Google Search Console: `http://localhost:3001/api/auth/callback/google-search-console`
- Google Tag Manager: `http://localhost:3001/api/auth/callback/google-tag-manager`

## Configuração no Supabase

1. **Execute o script SQL** `database_setup.sql` no seu projeto Supabase
2. **Configure as políticas RLS** conforme definido no script
3. **Configure o Storage** para o bucket `avatar` conforme `SETUP_STORAGE.md`

## Próximos Passos

1. Configure as variáveis de ambiente
2. Execute o script SQL no Supabase
3. Teste as integrações na página de configurações
4. Implemente as sincronizações específicas de cada plataforma 