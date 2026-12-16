# Integrações de geração da Luminar

Esta etapa adiciona a camada de backend para geração real, sem colocar chaves de provedores no navegador.

## Provedores previstos

- **Imagem:** OpenAI Images API com `gpt-image-2.6-flare`. Quando há imagem de referência salva no item da Biblioteca, a função usa o endpoint de edição; sem referência, usa o endpoint de geração.
- **Vídeo:** Runway Dev com o modelo `kling_4_5`, usando image-to-video. O envio retorna uma tarefa assíncrona; a Luminar consulta o status pelo identificador e salva o resultado no Storage privado.

A API de vídeo Sora foi descontinuada em 24 de setembro de 2026 e não é utilizada nesta implementação.

## Arquitetura

`public/workspace/app.js` chama a Edge Function `luminar-generate` com a sessão do usuário. A função valida novamente a sessão no Supabase, passando explicitamente o access token recebido a `auth.getUser(accessToken)`, e usa o cliente autenticado do usuário; assim, as políticas RLS continuam aplicadas em consultas, uploads e atualizações.

A tabela `creative_generation_jobs` registra provedor, modelo, status, erro e caminho do arquivo final. As mídias geradas são guardadas no bucket privado `luminar-creative-assets` em uma pasta identificada pelo usuário.

A interface libera o botão de gerar somente depois que o prompt for salvo na Biblioteca. Para vídeo, é necessário salvar também uma imagem de referência do produto. O processamento do Runway é consultado manualmente, respeitando intervalo mínimo de cinco segundos. A função limita o início a cinco gerações por usuário a cada dez minutos para reduzir abuso e custos inesperados.

## Segredos necessários

Adicionar no projeto Supabase em **Edge Functions → Secrets**:

- `OPENAI_API_KEY`: chave de API do projeto OpenAI usado para gerar imagens.
- `RUNWAYML_API_SECRET`: chave de API do Runway Dev usada para gerar vídeos.

Não colocar essas chaves em `public/`, no código do navegador, no GitHub, nem em arquivos versionados. Não usar chave `service_role` ou `sb_secret` no cliente.

A OpenAI pode exigir verificação da organização antes de liberar os modelos GPT Image. O Runway exige conta/API key e créditos disponíveis no provedor.

## Status da publicação

A Edge Function `luminar-generate` foi publicada no projeto Supabase em 15/12/2026 e está **ACTIVE (versão 1)**. A verificação JWT do gateway está ativada (`verify_jwt = true`): o cabeçalho `Authorization` recebe o JWT de sessão do usuário; a chave `sb_publishable` é usada como chave de aplicação (`apikey`), não como token Bearer. A função também valida a sessão com `auth.getUser()`.

O usuário confirmou que cadastrou os segredos `OPENAI_API_KEY` e `RUNWAYML_API_SECRET` no Supabase. Os valores não são lidos, exibidos nem versionados no repositório.

**A publicação da função não executou nenhuma geração paga.** O teste de ponta a ponta ainda depende de uma versão da interface Luminar publicada na Vercel e de uma conta autenticada. Os deploys da Vercel seguem pausados até autorização do usuário.

A função não usa uma chave administrativa para ler ou gravar dados do usuário; as operações passam pelo token autenticado e pelas políticas RLS.

## Limites atuais

- Imagem: saída PNG quadrada de 1024 × 1024.
- Vídeo: 8 segundos, resolução automática em 1080p, mantendo a proporção da imagem de referência.
- O preço público do Kling 4.5 em 1080p está documentado em 24,6 créditos por segundo; 8 segundos correspondem a aproximadamente 197 créditos, sujeitos à tabela vigente e às regras de arredondamento do provedor.
- Referência de imagem: deve estar salva na Biblioteca antes de gerar vídeo; para Kling 4.5, usar JPG, PNG ou WebP, com até 15 MB (limite operacional abaixo do teto de 16 MB para URLs do Runway).
- Roteiro de vídeo: a função aplica limite de segurança de 20 mil caracteres para prompts em português.
- Saídas de vídeo: limite de 50 MB para armazenamento local da Luminar.

A duração, a qualidade, os modelos e os custos finais dependem da conta e das opções habilitadas por cada provedor. A geração só deve ser habilitada ao usuário depois que as chaves e a Edge Function estiverem configuradas.

Referências oficiais consultadas em 15/12/2026:
- OpenAI Images API: https://developers.openai.com/api/reference/resources/images/methods/generate
- OpenAI Image Edits: https://developers.openai.com/api/reference/resources/images/methods/edit
- Runway Kling 4.5 e consumo: https://docs.dev.runwayml.com/guides/models/
- Runway Image-to-Video: https://docs.dev.runwayml.com/assets/inputs/
