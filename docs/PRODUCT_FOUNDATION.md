# Documento fundador — Plataforma de Garimpo e Conteúdo para Afiliados Shopee

> Status: primeira versão elaborada a partir do briefing enviado; aguarda revisão do responsável pelo produto. Requisitos de dados, integrações e provedores de geração ainda precisam de validação técnica.

## 1. Visão do produto

Construir uma plataforma que ajude afiliados da Shopee a descobrir produtos com potencial de divulgação e transformar essas oportunidades em conteúdo promocional. O produto reúne, em um único fluxo, **garimpo de produtos, criação de imagens e criação de vídeos curtos**.

A plataforma deve reduzir o tempo entre encontrar uma oportunidade e ter material pronto para divulgá-la.

## 2. Problema que queremos resolver

Afiliados precisam pesquisar produtos, comparar demanda, concorrência e comissão e, depois, produzir conteúdo para diferentes canais. Essas tarefas costumam exigir ferramentas e processos separados.

A plataforma deve ajudar o afiliado a responder três perguntas:

1. **Vale a pena divulgar este produto?** — há sinais de procura, concorrência administrável e comissão interessante?
2. **Como posso apresentá-lo melhor?** — que imagem publicitária comunica o valor do produto sem descaracterizá-lo?
3. **Como posso promovê-lo em vídeo?** — que roteiro e formato curto podem demonstrar o produto com clareza?

## 3. Público principal

Afiliados da Shopee, iniciantes ou experientes, que procuram oportunidades de divulgação e precisam produzir conteúdo de maneira recorrente. A experiência deve ser simples para quem não é especialista em análise de dados, edição de imagem ou edição de vídeo.

## 4. Proposta de valor

- Descobrir oportunidades em vez de pesquisar produtos manualmente em várias fontes.
- Comparar procura, concorrência e potencial de comissão em um só lugar.
- Priorizar oportunidades com critérios compreensíveis e dados rastreáveis.
- Criar imagens e vídeos promocionais a partir do produto selecionado.
- Trabalhar em uma experiência responsiva, tanto no computador quanto no celular.

## 5. Estrutura principal da aplicação

A navegação principal terá três áreas:

1. **Garimpar** — área central do produto e primeira prioridade de desenvolvimento.
2. **Gerar Imagem** — criação de peças publicitárias com IA.
3. **Gerar Vídeo** — criação de vídeos curtos com IA.

Em dispositivos móveis, as três abas devem permanecer acessíveis em uma navegação inferior fixa, conforme a experiência descrita. No desktop, a navegação pode adaptar-se ao espaço disponível, mantendo as três áreas claramente identificadas.

## 6. Requisitos funcionais

### 6.1 Garimpar — prioridade máxima

A plataforma deve montar e atualizar diariamente uma seleção de produtos para divulgação.

Cada card de produto deverá apresentar, quando houver fonte confiável:

- Imagem original do produto.
- Nome e preço atual.
- Quantidade de afiliados que divulgam o produto.
- Volume de vendas no período informado, preferencialmente mensal.
- Valor estimado de comissão por venda e percentual, quando disponíveis.
- Categoria.
- Link para a página do produto na Shopee e, quando possível, link de afiliado.

A lista deve permitir ordenar e filtrar por menor concorrência, maior volume de vendas, maior comissão, faixa de preço, categoria e melhor oportunidade.

A ordenação **Melhores Oportunidades** deverá considerar, no mínimo, sinais de demanda, concorrência e comissão. O cálculo deve ser explicável e seus pesos devem ser calibrados após validar as fontes de dados; não apresentar um score opaco como se fosse uma garantia de vendas.

A atualização automática deverá ocorrer em ciclo diário, com horário da última coleta visível. A plataforma deverá manter histórico de produtos e snapshots para reduzir repetição, identificar mudanças e retirar oportunidades que perderam relevância.

### 6.2 Gerar Imagem — segunda prioridade

O usuário poderá selecionar um produto do Garimpar ou enviar uma imagem própria, escolher um estilo, escrever um prompt e gerar uma peça publicitária.

Estilos iniciais:

- Produto em ambiente bonito.
- Fotografia profissional com o produto em destaque.
- Produto sendo utilizado por uma pessoa.
- Anúncio de loja.
- Lifestyle.
- Fundo sofisticado.
- Prompt personalizado.

O fluxo deve permitir visualizar o resultado, gerar novamente, baixar a imagem e copiar o prompt. A imagem original deverá ser preservada como referência.

**Fidelidade do produto:** a geração não deve inventar nem alterar características essenciais, incluindo formato, cor, proporções, embalagem, rótulos, logotipos, detalhes ou acessórios. Quando o modelo generativo não conseguir garantir essa fidelidade, priorizar compor a imagem original do produto em um cenário criado por IA, em vez de regenerar o produto. O resultado deve ser apresentado para revisão do usuário.

### 6.3 Gerar Vídeo — terceira prioridade

O usuário poderá selecionar um produto do Garimpar ou enviar uma imagem, escolher o estilo, configurar a narração, editar o roteiro e gerar um vídeo.

Estilos iniciais:

- POV.
- Modelo apresentando ou utilizando o produto.
- Unboxing.
- Produto em ambiente bonito.
- Demonstração do produto.
- Vídeo publicitário.
- Produto em destaque.

Narração: com ou sem voz; quando ativada, oferecer voz feminina ou masculina e campo para texto próprio ou sugestão de roteiro por IA.

Padrão solicitado: **vertical 9:16, 720p, 8 segundos e MP4**. Essas configurações são os padrões do produto e deverão ser validadas com o provedor de geração escolhido antes de prometer disponibilidade técnica.

O vídeo deve manter o produto como elemento principal e preservar suas características reais. Deve permitir gerar, visualizar, gerar novamente e baixar o MP4.

## 7. Regras de confiabilidade dos dados

A confiança nos dados é parte central da proposta de valor. A interface e os serviços devem obedecer às seguintes regras:

- Nunca inventar quantidade de afiliados, vendas, preço ou comissão.
- Distinguir dado oficial, dado observado, estimativa e dado indisponível.
- Informar a origem e o horário da última atualização de cada dado relevante.
- Exibir o período exato associado a métricas de vendas; não rotular vendas acumuladas como vendas mensais.
- Não converter comissão percentual em valor garantido. Quando calculada, identificar como estimativa e explicar a base utilizada.
- Não misturar dados de períodos ou fontes incompatíveis sem sinalizar.
- Produtos com dados insuficientes podem aparecer como oportunidades exploratórias, mas não devem receber uma pontuação de alta confiança sem evidência.
- Se uma fonte deixar de funcionar ou ficar desatualizada, sinalizar a limitação em vez de manter números como se fossem atuais.

### 7.1 Lacuna de dados a resolver na descoberta técnica

A descoberta documental encontrou a Open API oficial do Programa de Afiliados Shopee. A Shopee descreve capacidades de consulta de ofertas de produtos, geração de short links e relatórios de conversões/validações. Uma referência técnica de terceiros descreve o endpoint GraphQL brasileiro e campos candidatos como nome, imagem, preço, vendas e comissão; como não é documentação oficial, esses campos e, principalmente, o período do campo `sales` precisam ser confirmados com credenciais autorizadas no Explorer.

A contagem de afiliados que promovem cada produto segue sem fonte confirmada. A documentação oficial da Shopee também mostra que os “Produtos mais vendidos” consideram vendas dos últimos 30 dias e “Tendências” considera procura nos últimos 7 dias no Portal do Afiliado. Isso permite usar sinais oficiais de procura, mas não autoriza rotular uma métrica de vendas sem período conhecido como vendas mensais.

Não utilizar scraping: os Termos do Programa de Afiliados, seção 4.3(d), proíbem métodos automatizados de extração de dados para os fins descritos na cláusula. A matriz e o plano de validação estão em [Viabilidade de dados Shopee](SHOPEE_DATA_FEASIBILITY.md).

Referências oficiais e complementares, com força das evidências e ressalvas, estão reunidas em [Viabilidade de dados Shopee](SHOPEE_DATA_FEASIBILITY.md).

### 7.2 Modelo inicial de oportunidade

O ranking deverá combinar quatro dimensões, sem fixar pesos antes de validar os dados:

1. **Demanda:** vendas no período, tendência ou outros sinais de procura disponíveis.
2. **Concorrência:** quantidade de afiliados promovendo o mesmo produto, caso seja mensurável por fonte confiável.
3. **Comissão:** valor e percentual potencial, com regras e condições da fonte.
4. **Confiança:** qualidade, cobertura, atualidade e proveniência dos dados.

O score deverá ser explicável na interface. A dimensão de confiança não pode ser escondida: dados incompletos devem reduzir a certeza da recomendação, não criar uma falsa oportunidade.

## 8. Atualização e histórico

- Executar uma coleta diária e registrar início, conclusão, falhas e horário.
- Atualizar preço, comissão, disponibilidade e métricas sempre que a fonte permitir.
- Manter snapshots históricos com data e origem.
- Deduplicar produtos por identificador estável da Shopee, quando disponível.
- Evitar repetir a mesma seleção diariamente sem mudança material nos dados.
- Remover da lista principal ou rebaixar produtos que perderam relevância, mantendo o histórico para auditoria.
- Mostrar claramente a última atualização geral e, quando necessário, a atualização individual de cada produto.

## 9. Direção de experiência e design

A interface deve ser minimalista, sofisticada, objetiva e fácil de usar. A referência visual fornecida foi a Lifemed ([lifemed.ai](https://lifemed.ai/)), usada somente como inspiração de princípios visuais, não como modelo a copiar.

Princípios desejados:

- Hierarquia tipográfica clara e títulos objetivos.
- Respiro e espaço em branco, sem desperdiçar espaço necessário à comparação de dados.
- Superfícies neutras e cartões discretos.
- Cor de destaque usada com moderação.
- Imagens de produto grandes o suficiente para reconhecimento.
- Métricas apresentadas com rótulos claros, unidades e período.
- Ações primárias evidentes e consistentes.
- Componentes e estados responsivos, com boa leitura em telas pequenas.
- Estados vazios, carregamento, erro e dados desatualizados tratados com o mesmo cuidado visual que o estado ideal.

O sistema visual próprio está descrito em [design-systems/affiliate-platform/DESIGN.md](../design-systems/affiliate-platform/DESIGN.md).

## 10. Prioridades de entrega

### Fase 0 — Descoberta e validação

- Validar fontes e permissões dos dados de produtos, vendas, afiliados e comissões.
- Definir os campos que podem ser exibidos como oficiais, observados ou estimados.
- Criar fluxo, arquitetura inicial e protótipo responsivo no OpenDesign.
- Validar a experiência da aba Garimpar com usuários representativos.

### Fase 1 — Garimpar

- Ingestão autorizada de produtos e métricas.
- Cards, filtros, ordenação e score explicável.
- Atualização diária, histórico, deduplicação e rastreabilidade.
- Link de produto e link de afiliado quando disponível.
- Observabilidade e tratamento de falhas da coleta.

### Fase 2 — Gerar Imagem

- Seleção de produto ou upload.
- Prompts, estilos e geração.
- Preservação do produto, prévia, nova geração e download.

### Fase 3 — Gerar Vídeo

- Seleção de produto ou upload.
- Estilos, roteiro e narração.
- Geração no padrão vertical definido, prévia, nova geração e download MP4.

## 11. Qualidade, segurança e operação

- Credenciais de integrações nunca devem ser gravadas no código, logs ou arquivos versionados.
- Usar apenas fontes e integrações autorizadas e respeitar os termos aplicáveis.
- Validar entradas, uploads, URLs e arquivos gerados.
- Proteger dados e arquivos dos usuários com controles de acesso apropriados.
- Registrar falhas das tarefas agendadas e permitir reprocessamento seguro.
- Testar os cálculos do ranking, atualização, deduplicação e estados de erro.
- Não declarar uma integração, teste ou recurso como concluído sem evidência verificável.

## 12. Princípio orientador

**Encontrar oportunidades confiáveis e facilitar a criação de conteúdo fiel ao produto.** A plataforma deve ser útil antes de ser impressionante: dados honestos, decisões compreensíveis e conteúdo que o afiliado possa revisar e usar com confiança.
