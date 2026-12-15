# Plataforma de Garimpo e Conteúdo para Afiliados Shopee

Uma plataforma para ajudar afiliados a descobrir produtos com potencial de divulgação e criar conteúdo promocional com inteligência artificial.

## Visão do produto

Reunir em um único lugar:
- **Garimpar:** descobrir e comparar produtos considerando demanda, concorrência e comissão, com fontes e atualização dos dados rastreáveis.
- **Gerar Imagem:** criar peças publicitárias com o produto selecionado ou uma imagem enviada pelo usuário.
- **Gerar Vídeo:** produzir vídeos promocionais curtos, com opções de estilo e narração.

A prioridade inicial é Garimpar. A criação de imagens vem em seguida; a geração de vídeos será desenvolvida depois.

## Documentação do produto

- [Documento fundador](docs/PRODUCT_FOUNDATION.md) — visão, requisitos, regras de confiabilidade e fases.
- [Direção visual](docs/DESIGN_DIRECTION.md) — princípios visuais inspirados na referência Lifemed, sem clonagem.
- [Brief do website e login](docs/PUBLIC_SITE_AND_LOGIN_BRIEF.md) — proposta inicial da landing page, autenticação, estados e critérios de aceite.
- [Viabilidade de dados Shopee](docs/SHOPEE_DATA_FEASIBILITY.md) — fontes, API, lacunas de dados, conformidade e escopo recomendado para o MVP Garimpar.
- [Design system inicial](design-systems/affiliate-platform/DESIGN.md) — tokens provisórios e regras para prototipagem no OpenDesign.
- [Regras para agentes](AGENTS.md) — fluxo e princípios obrigatórios para ECC, Copilot e OpenDesign.

## Ferramentas de desenvolvimento

Este repositório está preparado para usar o [Everything Claude Code (ECC)](https://github.com/affaan-m/ECC) com o GitHub Copilot CLI. Os agentes, skills e instruções gerados ficam versionados em `.github/agents/`, `.github/skills/` e `.github/instructions/ecc/`.

O [OpenDesign](https://github.com/conexaworld-cyber/open-design) é utilizado como workspace de briefing, design system e prototipação. Seu repositório é mantido separado do código da aplicação.

## Princípio de confiabilidade

Nenhuma métrica de produto, afiliados, vendas, comissão ou popularidade deve ser inventada. Cada dado precisa ter fonte, período e horário de atualização; estimativas devem ser identificadas como estimativas. A Shopee documenta uma Open API de afiliados para ofertas, links e relatórios; o acesso da conta, os campos específicos da API brasileira e a semântica de vendas precisam ser validados. A contagem de afiliados concorrentes ainda não tem fonte confirmada.

## Aplicação web — primeira entrega

**Site publicado:** [https://conexa-ia-web.vercel.app](https://conexa-ia-web.vercel.app) — primeira implantação no subdomínio padrão Vercel; ainda sem domínio próprio.

A primeira versão da experiência pública está em `public/`:
- `public/index.html` — landing page responsiva.
- `public/cadastro/` — interface de cadastro aberto.
- `public/login/` — interface de login.
- `public/recuperar-senha/` — interface de recuperação.
- `public/styles.css` e `public/app.js` — estilos e interações do protótipo.

A autenticação ainda não está conectada: os formulários validam os campos no navegador e informam que nenhuma conta/sessão foi criada. Não usar em produção como sistema de autenticação até integrar um provedor, persistência, proteção de rotas, termos e política de privacidade.

Para visualizar localmente, use `npx http-server public -p 3000` e abra `http://localhost:3000`.

## Estado atual

Landing page, cadastro, login e recuperação de senha implementados como protótipo front-end estático. Autenticação real e integração Shopee ainda não implementadas.
