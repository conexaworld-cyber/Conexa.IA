# Integrações de geração da Luminar

Esta etapa adiciona a camada de backend para geração real, sem colocar chaves de provedores no navegador.

## Provedores previstos

- **Imagem:** OpenAI Images API com `gpt-image-2.6-flare`. Quando há imagem de referência salva no item da Biblioteca, a função usa o endpoint de edição; sem referência, usa o endpoint de geração.
- **Vídeo:** Runway Dev com o modelo `kling_4_5`, usando image-to-video. O envio retorna uma tarefa assíncrona; a Luminar consulta o status pelo identificador e salva o resultado no Storage privado.

A API de vídeo Sora foi descontinuada em 24 de setembro de 2026 e não é utilizada nesta implementação.

## Arquitetura

`public/workspace/app.js` chama a Edge Function `luminar-generate` com a sessão do usuário. A função valida novamente a sessão no Supabase e usa o cliente autenticado do usuário, portanto as políticas RLS continuam aplicadas em consultas, uploads e atualizações.

A tabela `creative_generation_jobs` registra provedor, modelo, status, erro e caminho do arquivo final. As mídias geradas são guardadas no bucket privado `luminar-creative-assets` em uma pasta identificada pelo usuário.

A interface libera o botão de gerar somente depois que o prompt for salvo na Biblioteca. Para vídeo, é necessário salvar também uma imagem de referência do produto. O processamento do Runway é consultado manualmente, respeitando intervalo mínimo de cinco segundos. A função limita o início a cinco gerações por usuário a cada dez minutos para reduzir abuso e custos inesperados.

## Segredos necessários

Adicionar no projeto Supabase em **Edge Functions → Secrets**:

- `OPENAI_API_KEY`: chave de API do projeto OpenAI usado para gerar imagens.
- `RUNWAYML_API_SECRET`: chave de API do Runway Dev usada para gerar vídeos.

Não colocar essas chaves em `public/`, no código do navegador, no GitHub, nem em arquivos versionados. Não usar chave `service_role` ou `sb_secret` no cliente.

A OpenAI pode exigir verificação da organização antes de liberar os modelos GPT Image. O Runway exige conta/API key e créditos disponíveis no provedor.

## Publicação futura

A função está versionada em `supabase/functions/luminar-generate/index.ts`, mas **ainda não foi publicada no Supabase**. Antes de ativá-la:

1. Adicionar os dois segredos no Supabase.
2. Publicar a função `luminar-generate` com verificação JWT do gateway desativada (`verify_jwt = false`) porque a chave pública moderna `sb_publishable` não é um JWT. A própria função valida o token da sessão com `auth.getUser()`.
3. Testar com uma conta autenticada, primeiro imagem sem referência, depois edição com imagem, e por fim vídeo com imagem de referência.
4. Confirmar a geração e o download de cada arquivo na Biblioteca.

A função não usa uma chave administrativa para ler ou gravar dados do usuário; as operações passam pelo token autenticado e pelas políticas RLS.

## Limites atuais

- Imagem: saída PNG quadrada de 1024 × 1024.
- Vídeo: 8 segundos, resolução automática em 1080p, mantendo a proporção da imagem de referência.
- O preço público do Kling 4.5 em 1080p está documentado em 24,6 créditos por segundo; 8 segundos correspondem a aproximadamente 197 créditos, sujeitos à tabela vigente e às regras de arredondamento do provedor.
- Referência de imagem: deve estar salva na Biblioteca antes de gerar vídeo.
- Saídas de vídeo: limite de 50 MB para armazenamento local da Luminar.

A duração, a qualidade, os modelos e os custos finais dependem da conta e das opções habilitadas por cada provedor. A geração só deve ser habilitada ao usuário depois que as chaves e a Edge Function estiverem configuradas.

Referências oficiais consultadas em 15/12/2026:
- OpenAI Images API: https://developers.openai.com/api/reference/resources/images/methods/generate
- OpenAI Image Edits: https://developers.openai.com/api/reference/resources/images/methods/edit
- Runway Kling 4.5 e consumo: https://docs.dev.runwayml.com/guides/models/
- Runway Image-to-Video: https://docs.dev.runwayml.com/assets/inputs/
