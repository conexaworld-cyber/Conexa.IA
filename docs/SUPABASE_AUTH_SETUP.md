# Supabase Auth — Luminar

## Implementação

A autenticação do front-end usa o pacote @supabase/supabase-js versão 2.120.1 pelo bundle UMD fixado do jsDelivr. O cliente recebe apenas a URL do projeto e a chave publishable. **Nunca** inserir uma service_role, secret key, token administrativo ou senha de banco em arquivos públicos.

Projeto Supabase conectado:
- Projeto: conexa.IA
- Ref: vayyotwheqbmeszkhvxu
- URL: https://vayyotwheqbmeszkhvxu.supabase.co

A chave publishable está no arquivo público public/supabase-config.js; isso é esperado para aplicações de navegador. Ela não concede privilégios administrativos. Qualquer dado futuro em tabelas deverá ter RLS e políticas de propriedade por usuário.

## Configuração necessária no painel Supabase

No projeto, abrir **Authentication → URL Configuration**:

- Definir a **Site URL** como o domínio canônico de produção: https://conexa-ia-web-conexa-ia.vercel.app
- Em **Redirect URLs**, adicionar:
  - https://conexa-ia-web-git-design-conexa-reference-system-conexa-ia.vercel.app/**
  - https://conexa-ia-web-conexa-ia.vercel.app/**
  - http://localhost:3000/** (somente para desenvolvimento local)

Na branch de preview, os links usam o domínio estável da branch para não depender de URLs únicas de cada deploy. No domínio canônico de produção, o cliente usa automaticamente a origem atual. Antes de mudar o domínio de produção, atualizar também productionOrigin em public/supabase-config.js e os Redirect URLs do Supabase.

Em **Authentication → Providers → Email**, manter o provedor de e-mail habilitado e a confirmação de e-mail ativa. Para uso público em produção, configurar um SMTP próprio e testar a entrega dos e-mails.

## Confirmação de e-mail e proteção do preview

- O cadastro direciona o e-mail de confirmação para `/confirm-email/` no domínio da branch de preview.
- A página valida a sessão retornada pelo Supabase, confere `email_confirmed_at`, encerra a sessão temporária e exibe confirmação com contagem regressiva de cinco segundos antes de encaminhar ao login.
- O cliente está em fluxo implicit, adequado a este site estático client-only; o SDK detecta e processa o retorno no fragmento da URL.
- A proteção SSO da Vercel foi sobrescrita somente para o alias estável da branch de preview, para que o link de e-mail possa abrir a página pública. A configuração global do projeto e a produção não foram alteradas.

## Fluxos implementados

1. Cadastro com nome, e-mail e senha; envia link de confirmação.
2. Login por e-mail e senha.
3. Recuperação por e-mail e formulário para cadastrar uma nova senha.
4. Sessão persistente gerenciada pelo SDK Supabase.
5. Verificação de usuário no carregamento do workspace e botão de sair.

## Validação após configurar os redirecionamentos

- Criar uma conta com um endereço de e-mail de teste e confirmar o link recebido.
- Entrar e verificar se /workspace/ abre.
- Abrir /workspace/ em uma janela anônima; deve redirecionar para /login/.
- Solicitar recuperação, abrir o link, definir uma nova senha e entrar novamente.
- Sair pelo avatar do workspace.

## Limite de segurança desta etapa

O workspace atual é uma aplicação estática; a guarda de rota impede a exibição da interface sem uma sessão Supabase válida no navegador. Isso não substitui autorização no servidor para APIs privadas. Antes de adicionar dados de usuário, endpoints, funções ou tabelas, validar o JWT no backend e implementar RLS com políticas que limitem cada registro ao usuário proprietário.
