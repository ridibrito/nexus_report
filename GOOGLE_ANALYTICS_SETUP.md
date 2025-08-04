# 🔐 Configuração Google Analytics OAuth

## 📋 Passo a Passo

### 1. Acesse Google Cloud Console
- Vá para: https://console.cloud.google.com/
- Faça login com sua conta Google

### 2. Crie um Projeto (ou use um existente)
- Clique em "Selecionar projeto" no topo
- Clique em "Novo projeto" ou selecione um existente
- Dê um nome como "Nexus Reports Analytics"

### 3. Ative as APIs Necessárias
- Vá para "APIs e serviços" > "Biblioteca"
- Procure e ative:
  - **Google Analytics API**
  - **Google Analytics Data API**
  - **Google Analytics Admin API**

### 4. Configure Credenciais OAuth
- Vá para "APIs e serviços" > "Credenciais"
- Clique em "Criar credenciais" > "ID do cliente OAuth 2.0"
- Selecione "Aplicativo da Web"
- Configure:
  - **Nome**: Nexus Reports Analytics
  - **URIs de redirecionamento autorizados**:
    - `http://localhost:3000/api/auth/callback/google-analytics`
    - `http://localhost:3000/api/auth/callback/google-analytics/`

### 5. Copie as Credenciais
- **Client ID**: Copie o ID do cliente
- **Client Secret**: Clique em "Mostrar" e copie o segredo

### 6. Adicione ao .env.local
```bash
NEXT_PUBLIC_GOOGLE_ANALYTICS_CLIENT_ID=seu_client_id_aqui
GOOGLE_ANALYTICS_CLIENT_SECRET=seu_client_secret_aqui
```

### 7. Teste a Integração
- Reinicie o servidor: `npm run dev`
- Vá para `/settings`
- Clique em "Conectar" no Google Analytics
- Deve redirecionar para o Google e pedir permissões

## ⚠️ Importante
- Certifique-se de que a conta Google tem acesso ao Google Analytics
- Configure as permissões corretas no Google Analytics
- Teste primeiro em desenvolvimento antes de usar em produção 