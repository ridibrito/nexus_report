# 🚀 Nexus Reports - Plataforma de Relatórios e Analytics

Uma plataforma SaaS completa para centralizar relatórios de tráfego pago e gestão financeira de clientes em um único dashboard intuitivo.

## ✨ Funcionalidades

- **Gestão de Clientes:** Cadastro e gerenciamento de clientes
- **Integrações OAuth:** Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Bing Ads
- **Redes Sociais:** Instagram, Facebook, LinkedIn, YouTube, Twitter, Pinterest
- **Analytics:** Google Analytics, Google Search Console, Google Tag Manager
- **Relatórios:** Geração e compartilhamento de relatórios
- **Dashboard:** Visão geral com métricas e performance
- **Autenticação:** Sistema completo de login/logout

## 🛠️ Tecnologias

- **Frontend:** Next.js 15, React 19, TypeScript
- **Backend:** Supabase (Database, Auth, Storage)
- **Styling:** Tailwind CSS 4, Radix UI
- **Icons:** Lucide React
- **Notifications:** Sonner

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone <repository-url>
cd reports
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env.local` na raiz do projeto:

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

# Adicione as outras plataformas conforme necessário...
```

### 4. Configure o banco de dados
Execute os scripts SQL no Supabase SQL Editor:

1. `database_minimal_setup.sql` - Estrutura básica
2. `add_missing_columns.sql` - Colunas adicionais
3. `create_test_workspace.sql` - Dados de teste

### 5. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

## 🔐 Configuração OAuth

### Verificar Status OAuth
```bash
npm run check-oauth
```

### Configurar Google Ads
1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um projeto e ative a API do Google Ads
3. Crie credenciais OAuth 2.0
4. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/google-ads`

### Configurar Meta Ads (Facebook)
1. Acesse [Facebook Developers](https://developers.facebook.com/)
2. Crie um app e adicione "Facebook Login"
3. Configure URIs de redirecionamento: `http://localhost:3000/api/auth/callback/meta-ads`

### Outras Plataformas
Consulte o arquivo `OAUTH_SETUP.md` para instruções detalhadas de todas as plataformas.

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Páginas Next.js
│   ├── api/               # Rotas da API
│   ├── dashboard/         # Dashboard principal
│   ├── workspaces/        # Gestão de clientes
│   ├── settings/          # Configurações
│   └── reports/           # Relatórios
├── components/            # Componentes React
│   ├── auth/             # Componentes de autenticação
│   ├── layout/           # Layout da aplicação
│   ├── settings/         # Componentes de configuração
│   └── ui/               # Componentes de UI
├── contexts/             # Contextos React
├── hooks/                # Custom hooks
├── lib/                  # Utilitários e configurações
│   ├── supabase/         # Configuração Supabase
│   └── integrations/     # Serviços de integração
└── types/                # Definições de tipos
```

## 🔧 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run start` - Servidor de produção
- `npm run lint` - Verificação de código
- `npm run check-oauth` - Verificar configurações OAuth

## 🎯 Modos de Funcionamento

### Modo de Desenvolvimento
- Sistema funciona sem configurações OAuth
- Simula integrações para desenvolvimento
- Perfeito para testes e demonstração

### Modo de Produção
- Requer configurações OAuth completas
- Integrações reais com as plataformas
- Funcionalidade completa

## 📊 Status das Integrações

O sistema mostra automaticamente o status das configurações OAuth:
- ✅ **Configurado:** OAuth real ativo
- ❌ **Não configurado:** Modo de desenvolvimento
- 🔧 **Configuração parcial:** Misto de real e simulado

## 🐛 Solução de Problemas

### Erro: "Configuração OAuth não encontrada"
- Verifique se as variáveis de ambiente estão definidas
- Execute `npm run check-oauth` para diagnóstico
- Reinicie o servidor após alterações

### Erro: "Redirect URI mismatch"
- Configure as URIs de redirecionamento corretas nas plataformas
- Verifique se `NEXT_PUBLIC_APP_URL` está correto

### Erro de banco de dados
- Execute os scripts SQL na ordem correta
- Verifique as políticas RLS no Supabase

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para suporte, abra uma issue no repositório ou entre em contato através dos canais oficiais.
