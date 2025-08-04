# Configuração do Nexus Reports

## 🚀 Configuração Inicial

### 1. Configurar Supabase

1. **Criar projeto no Supabase**:
   - Acesse [supabase.com](https://supabase.com)
   - Crie uma nova conta ou faça login
   - Clique em "New Project"
   - Escolha uma organização
   - Digite um nome para o projeto (ex: "nexus-reports")
   - Escolha uma senha para o banco de dados
   - Escolha uma região (recomendado: São Paulo)
   - Clique em "Create new project"

2. **Configurar variáveis de ambiente**:
   - No painel do Supabase, vá em Settings > API
   - Copie a URL do projeto e a anon key
   - Crie um arquivo `.env.local` na raiz do projeto com:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
   ```

3. **Executar o schema do banco de dados**:
   - No painel do Supabase, vá em SQL Editor
   - **PRIMEIRO**: Copie e cole o conteúdo do arquivo `supabase-schema-essential.sql`
   - Execute o script
   - **DEPOIS**: Copie e cole o conteúdo do arquivo `supabase-rls-policies-safe.sql`
   - Execute o script das políticas de segurança (versão segura)
   - **OPCIONAL**: Se o nome do usuário não estiver sendo registrado, execute o arquivo `update-user-trigger.sql`
   - **OPCIONAL**: Para funcionalidade de avatar, execute o arquivo `setup-storage.sql`

### 2. Configurar Storage (Opcional)

1. **Criar bucket para avatar**:
   - No painel do Supabase, vá em Storage
   - Clique em "New Bucket"
   - Nome: `avatar`
   - Marque "Public bucket"
   - Clique em "Create bucket"

2. **Executar políticas de storage**:
     - No SQL Editor, execute o arquivo `setup-storage-avatar-clean.sql`

### 3. Configurar Autenticação

1. **Configurar provedores de autenticação**:
   - No painel do Supabase, vá em Authentication > Providers
   - Mantenha Email habilitado
   - Configure as URLs de redirecionamento se necessário

2. **Configurar templates de email** (opcional):
   - Vá em Authentication > Email Templates
   - Personalize os templates de confirmação e reset de senha

### 3. Testar o Projeto

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar em desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Acessar o projeto**:
   - Abra [http://localhost:3000](http://localhost:3000)
   - Teste a navegação entre as páginas
   - Teste o formulário de login (crie uma conta primeiro)

## 📋 Estrutura do Banco de Dados

O projeto utiliza as seguintes tabelas principais:

- **users**: Extensão da tabela auth.users do Supabase
- **workspaces**: Ambientes isolados para cada cliente
- **data_integrations**: Conexões com APIs de anúncios
- **performance_data**: Dados de performance das campanhas
- **reports**: Relatórios gerados pelos usuários
- **notifications**: Notificações do sistema
- **user_settings**: Configurações dos usuários
- **billing**: Gestão de cobranças

## 🔐 Segurança

O projeto implementa Row Level Security (RLS) para garantir que:

- Usuários só acessem seus próprios dados
- Workspaces sejam isolados por usuário
- Integrações sejam vinculadas aos workspaces corretos

## 🎨 Design System

O projeto segue as seguintes diretrizes de design:

- **Cores**: Laranja suave (#ff6b35) como cor primária
- **Fundo**: Branco suave (#f5f5f5)
- **Tipografia**: Geist Sans
- **Componentes**: Design limpo e minimalista
- **Responsividade**: Mobile-first

## 🚀 Próximos Passos

### Implementações Pendentes

1. **Sistema de Workspaces**:
   - CRUD completo de workspaces
   - Interface para criar/editar workspaces
   - Seleção de workspace ativo

2. **Integrações com APIs**:
   - Google Ads API
   - Meta Ads API
   - TikTok Ads API
   - LinkedIn Ads API

3. **Dashboard Avançado**:
   - Gráficos com Recharts
   - Filtros de data
   - Métricas em tempo real

4. **Sistema de Relatórios**:
   - Geração de PDF
   - Agendamento de relatórios
   - Compartilhamento via link

5. **Gestão Financeira**:
   - Controle de orçamento
   - Alertas de saldo baixo
   - Integração com gateways de pagamento

### Configurações Opcionais

1. **Email Transacional**:
   - Configurar Resend ou SendGrid
   - Adicionar `RESEND_API_KEY` no `.env.local`

2. **Gateway de Pagamento**:
   - Configurar Stripe ou Mercado Pago
   - Adicionar chaves no `.env.local`

3. **Analytics**:
   - Configurar Google Analytics
   - Adicionar Vercel Analytics

## 🐛 Troubleshooting

### Problemas Comuns

1. **Erro de conexão com Supabase**:
   - Verifique se as variáveis de ambiente estão corretas
   - Confirme se o projeto está ativo no Supabase

2. **Erro de autenticação**:
   - Verifique se o RLS está configurado corretamente
   - Confirme se as políticas de segurança estão ativas

3. **Erro de upload de avatar**:
   - Verifique se o bucket "avatars" foi criado como público
   - Execute o script `setup-storage-safe.sql` no SQL Editor
   - Use o script `test-storage.js` para diagnosticar problemas
   - Verifique se o usuário está autenticado

4. **Erro de build**:
   - Execute `npm run build` para ver erros detalhados
   - Verifique se todas as dependências estão instaladas

### 🔧 Troubleshooting do Storage

Se você estiver enfrentando problemas com upload de avatars:

1. **Verificar configuração do bucket**:
   - No Supabase Dashboard, vá em Storage
   - Confirme que o bucket "avatars" existe e está marcado como público
   - Verifique se as políticas de storage foram aplicadas

2. **Testar configuração**:
   - Abra o console do navegador na página de perfil
   - Execute o script `debug-storage.js` para diagnóstico detalhado
   - Verifique os logs no console para identificar erros específicos

3. **Verificar políticas de storage**:
   - No SQL Editor, execute: `SELECT * FROM pg_policies WHERE tablename = 'objects';`
   - Confirme que as políticas para o bucket "avatars" estão ativas

4. **Reconfigurar storage** (se necessário):
   - Delete o bucket "avatars" no Dashboard
   - Recrie o bucket como público
   - Execute novamente o script `setup-storage-safe.sql`

### Logs Úteis

- **Desenvolvimento**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint`

## 📞 Suporte

Para dúvidas ou problemas:

1. Verifique a documentação do Supabase
2. Consulte os logs do console
3. Abra uma issue no repositório

---

**Nexus Reports** - Transformando a gestão de campanhas de tráfego pago 