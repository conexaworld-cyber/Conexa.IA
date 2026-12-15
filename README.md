# Conexa.IA — ECC no GitHub Actions

Este repositório usa o [Everything Claude Code (ECC)](https://github.com/affaan-m/ECC) com o destino **GitHub Copilot CLI**.

## O que fica instalado

O workflow `.github/workflows/ecc-agent.yml` instala o perfil `developer` do pacote oficial `ecc-universal@2.2.3` e grava os arquivos gerados no próprio Git:
- `AGENTS.md`
- agentes personalizados em `.github/agents/`
- skills em `.github/skills/`

A instalação é repetida nas execuções para corrigir arquivos ausentes ou divergentes. A versão do ECC fica fixada no workflow para que uma mudança upstream não altere o ambiente sem revisão.

## Execução automática

O workflow roda:
- em pushes para `main` (exceto alterações apenas nos arquivos gerados);
- semanalmente, às segundas-feiras;
- manualmente em **Actions → ECC Copilot Review → Run workflow**.

A revisão usa o Copilot CLI e publica o relatório no resumo da execução do GitHub Actions. O job de IA é somente leitura: não recebe permissão para gravar código ou fazer push.

## Requisitos da conta

O workflow usa o `GITHUB_TOKEN` efêmero com `copilot-requests: write`; não é necessário salvar um PAT ou uma chave de API. A conta proprietária do repositório precisa ter acesso/licença ao GitHub Copilot CLI e a funcionalidade de uso do Copilot CLI em Actions precisa estar habilitada. O consumo é contabilizado conforme a modalidade Copilot da conta.

## Limitações do destino Copilot

O adaptador Copilot do ECC disponibiliza agentes e skills no repositório. Os hooks de runtime do ECC são específicos de outros harnesses e não são executados pelo Copilot CLI. O GitHub Actions também não mantém um processo ligado continuamente: cada execução usa um runner temporário e termina ao concluir o job.

## Atualização do ECC

A versão está fixada em `2.2.3` no workflow. Para atualizar, altere a versão em `npm install ecc-universal@...`, revise o diff gerado e faça push para `main`.
