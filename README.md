# Conexa.IA — ECC no GitHub Actions

Este repositório integra o [Everything Claude Code (ECC)](https://github.com/affaan-m/ECC) ao **GitHub Copilot CLI**.

## O que fica instalado

O workflow `.github/workflows/ecc-agent.yml` obtém o código oficial do ECC no commit fixado `a708b41a936c9aeb073f5cf0baaa4b5ff003f7ad`, instala o perfil `full` para o destino Copilot e grava os arquivos gerados no próprio Git:
- agentes personalizados em `.github/agents/`;
- skills em `.github/skills/`;
- regras convertidas para instruções Copilot em `.github/instructions/ecc/`;
- helpers necessários sob `.github/ecc/`.

A instalação é repetida nas execuções para reparar arquivos ausentes ou divergentes. O clone do ECC fica no runner temporário; apenas os arquivos gerados são mantidos neste repositório.

## Execução automática

O workflow roda em pushes para `main` (exceto alterações apenas nos arquivos gerados), semanalmente às segundas-feiras e manualmente em **Actions → ECC Copilot Review → Run workflow**.

A revisão usa o Copilot CLI e publica o relatório no resumo da execução do GitHub Actions. Por segurança e porque a política Copilot desta conta recusou a primeira chamada, esse job só roda depois de habilitado explicitamente. Em **Settings → Secrets and variables → Actions → Variables**, crie `ECC_COPILOT_ENABLED` com valor `true`, depois habilite o Copilot CLI em [github.com/settings/copilot](https://github.com/settings/copilot). A conta precisa ter um plano elegível e a política de uso em Actions autorizada. O job de IA é somente leitura: não recebe permissão para gravar código ou fazer push. Sem essa variável, a instalação ECC continua automática e o job de revisão fica ignorado.

## Requisitos da conta

O workflow usa o `GITHUB_TOKEN` efêmero com `copilot-requests: write`; não é necessário salvar um PAT ou uma chave de API. A conta proprietária do repositório precisa ter acesso/licença ao GitHub Copilot CLI. O consumo é contabilizado conforme a modalidade Copilot da conta.

## Limitações

O adaptador Copilot do ECC instala agentes, skills, regras e helpers compatíveis, mas **não instala hooks de runtime nem comandos de slash** que dependem do modelo de eventos de outros harnesses. Cada execução do GitHub Actions usa um runner temporário; a persistência vem dos arquivos versionados neste repositório, não de um processo 24/7.

## Atualização do ECC

O commit upstream está fixado em `a708b41a936c9aeb073f5cf0baaa4b5ff003f7ad`. Para atualizar, altere `ECC_SOURCE_SHA` no workflow para um commit revisado do repositório oficial e faça push para `main`.
