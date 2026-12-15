# Viabilidade de dados — Shopee Affiliate Open API

> Data da pesquisa: 14/12/2026  
> Escopo: Shopee Brasil, descoberta de produtos para afiliados.  
> Status: descoberta documental concluída parcialmente; acesso autenticado e teste de resposta ainda pendentes.

## 1. Conclusão executiva

A descoberta encontrou uma **Open API oficial do Programa de Afiliados Shopee**. A Shopee descreve a API como capaz de recuperar listas de ofertas de produtos, gerar links curtos e consultar relatórios de conversões e relatórios validados. No Brasil, o Portal do Afiliado também apresenta a área Open API, embora sua tela dependa de JavaScript e o conteúdo autenticado não esteja publicamente legível.

Uma documentação técnica de terceiros que declara ser baseada na documentação pública da Shopee descreve o endpoint GraphQL brasileiro e a consulta `productOfferV2`, com possíveis campos para produto, imagem, preço, vendas e comissão. Como essa referência não é a documentação oficial, **o nome, o significado, a cobertura e os limites dos campos precisam ser confirmados com credenciais autorizadas no Explorer da própria Shopee antes de virarem contrato de dados**.

O requisito de contar quantos afiliados estão divulgando cada produto continua sem fonte confirmada. Não deve ser simulado nem deduzido a partir de métricas diferentes.

## 2. Fontes consultadas e força da evidência

| Fonte | O que sustenta | Força |
|---|---|---|
| Shopee Brasil — Recomendações de produtos | O Portal do Afiliado oferece “Produtos mais vendidos” (vendas nos últimos 30 dias) e “Tendências” (procura nos últimos 7 dias), além de filtros por categoria, canais e preço. | Oficial |
| Shopee Brasil — Como gerar links | O afiliado pode usar Oferta de Produto, obter link, filtrar por Comissão Extra e criar link personalizado com Sub_IDs. | Oficial |
| Shopee Brasil — Central do Afiliado | Relatórios medem a performance dos links do próprio afiliado: cliques, pedidos, itens vendidos, valor do pedido, compradores e comissão estimada. Há exportação de performance. | Oficial |
| Shopee — API Access (Central de Ajuda) | A Shopee descreve a Affiliate API com lista de ofertas da Shopee, marcas e produtos; geração de short link; relatórios de conversões e relatórios validados. O artigo consultado é regional de Singapura, portanto não prova sozinho os detalhes da operação brasileira. | Oficial, região diferente |
| Documentação técnica de terceiros sobre API Brasil | Descreve endpoint GraphQL `https://open-api.affiliate.shopee.com.br/graphql`, assinatura SHA-256, `productOfferV2` e campos como `itemId`, `productName`, `imageUrl`, `priceMin`, `priceMax`, `sales`, `commissionRate` e `commission`. O próprio site identifica a documentação como não oficial. | Secundária; exige confirmação |

## 3. Matriz de viabilidade dos campos

| Campo desejado | Evidência atual | Decisão para o MVP |
|---|---|---|
| Nome do produto | Campo `productName` descrito para `productOfferV2` em referência não oficial. | Candidato a disponível; validar no Explorer autenticado. |
| ID estável do produto | Campo `itemId` descrito na mesma referência. | Candidato a disponível; validar e usar para deduplicação se confirmado. |
| Imagem original | Campo `imageUrl` descrito na mesma referência. | Candidato a disponível; validar a URL, uso permitido e política de cache. |
| Preço atual | `priceMin` e `priceMax` descritos na mesma referência. | Candidato a disponível; confirmar moeda, variações e semântica de preço. |
| Vendas mensais | `sales` é descrito, mas a referência pública não esclarece o período nem a semântica. A UI oficial da Shopee distingue “mais vendidos” em 30 dias e “tendências” em 7 dias. | Não rotular `sales` como mensal até confirmar. Preferir indicador com janela temporal explicitamente conhecida. |
| Sinal de procura | A Shopee confirma produtos mais vendidos em 30 dias e tendências em 7 dias no Portal do Afiliado. A API regional oficialmente anunciada inclui listas de ofertas de produtos. | Usar Top Performance/ordenação por vendidos ou sinal de tendência apenas após confirmar o comportamento disponível na API Brasil. |
| Comissão percentual | `commissionRate`, `sellerCommissionRate` e `shopeeCommissionRate` descritos na documentação secundária. A Shopee confirma a existência de comissão padrão e Comissão Extra. | Candidato a disponível; exibir taxa e componentes separadamente quando a API confirmar. |
| Comissão estimada em R$ | Campo `commission` descrito na documentação secundária. | Candidato a disponível; rotular como estimativa e confirmar base de cálculo. |
| Link de afiliado | A Shopee documenta geração manual pelo Portal; a capacidade de gerar short link também aparece na descrição oficial da Affiliate API. | Prever geração de link no servidor; confirmar a mutation e as restrições da API Brasil. |
| Quantidade de afiliados divulgando | Não aparece na lista de campos documentada para `productOfferV2`, nem nas páginas oficiais consultadas. | **Indisponível até prova em contrário.** Não inventar. Manter o campo ausente/“sem dado”; investigar fonte autorizada separada. |
| Vendas realizadas pelo usuário | A API de afiliados inclui relatórios de conversão/validação; a Central do Afiliado descreve métricas da performance dos links daquele afiliado. | Não confundir com vendas totais do produto na Shopee. É dado de performance individual/por link. |
| Categoria | A Shopee oferece filtro por categoria na interface oficial; a referência secundária da API descreve busca e filtros, mas o esquema completo precisa ser conferido. | Validar taxonomia e campo antes de prometer filtro total por categoria. |
| Avaliação da loja/produto | A referência secundária descreve `ratingStar` e campos da loja. | Opcional; validar no Explorer. Não usar como requisito bloqueante. |

## 4. Limites de uso e conformidade

Os Termos do Programa de Afiliados da Shopee Brasil, seção 4.3(d), proíbem meios automatizados de scraping ou outros métodos de extração para acessar, consultar, coletar ou usar propriedade intelectual e certas informações da Plataforma. Por isso:

- Não desenvolver robôs que raspem páginas da Shopee.
- Não usar endpoints privados ou não documentados por engenharia reversa.
- Não automatizar login ou coleta pelo navegador como alternativa à API.
- Priorizar a Open API e os mecanismos oficialmente oferecidos pelo Programa.
- Antes de colocar links de afiliado em qualquer mídia, validar as regras de mídia, divulgação, aprovação e uso de links aplicáveis a cada afiliado.
- Confirmar os termos e permissões de uso, armazenamento, atualização e exibição dos dados e imagens obtidos pela API.

A documentação oficial também explica que a comissão é calculada conforme a taxa aplicável e a compra concluída, podendo sofrer validações, limites ou estornos. Portanto, comissão apresentada antes da validação não pode ser descrita como pagamento garantido.

## 5. Arquitetura de integração proposta

### 5.1 Camada de integração

Criar um adaptador de servidor para a Shopee Affiliate Open API:

- Chamadas GraphQL feitas somente no backend.
- Credenciais nunca expostas ao navegador, logs ou repositório.
- Segredos protegidos por armazenamento seguro e criptografia em repouso.
- Tratamento de expiração, falhas, limites de chamadas e tentativas com backoff.
- Registro de operação, duração, quantidade de itens e estado da última sincronização, sem registrar segredos nem dados sensíveis.

A modalidade de credencial (conta da plataforma ou credencial de cada usuário afiliado), a possibilidade de múltiplas contas e o escopo exato dos dados retornados ainda precisam ser confirmados com a Shopee.

### 5.2 Catálogo e histórico

Separar os dados atuais do produto dos snapshots de coleta:

**Produto atual**
- Identificador Shopee.
- Nome, imagem e URLs.
- Loja e categoria, quando disponíveis.
- Preço(s) e moeda.
- Métricas de venda e período associado, quando conhecido.
- Taxa de comissão e componentes.
- Origem, horário de coleta e estado de confiança.

**Snapshot diário**
- Identificador do produto.
- Valores observados naquela execução.
- Fonte e versão do adaptador.
- Início/fim da janela de referência quando fornecida.
- Horário de coleta e validade.
- Diferenças em relação ao snapshot anterior.

**Dados por afiliado**
- Links gerados para cada conta precisam ser separados do cadastro global do produto.
- Não compartilhar entre usuários links que contenham tracking de outro afiliado.
- A associação entre credencial, usuário e links precisa ser validada no desenho de autenticação.

### 5.3 Atualização diária

Quando a API e os limites de uso permitirem:

1. Iniciar execução agendada uma vez ao dia.
2. Consultar páginas de ofertas e produtos elegíveis.
3. Validar e normalizar os campos retornados.
4. Atualizar catálogo e criar snapshots.
5. Calcular mudanças de preço, taxa e sinal de procura.
6. Recalcular o ranking com dados que tenham período e origem válidos.
7. Publicar horário e resultado da sincronização.
8. Alertar/registrar falhas e manter o último resultado claramente marcado como desatualizado.

A frequência final, paginação e limites devem respeitar a quota que a Shopee liberar para as credenciais.

## 6. Ranking do Garimpar

### Primeira versão (sem concorrência medida)

Não é correto calcular “baixa concorrência” sem medir concorrência. Até existir uma fonte autorizada para contagem de afiliados, o MVP deve trabalhar com:

- **Demanda observada:** sinal de vendidos/top performance e janela temporal confirmada.
- **Comissão:** percentual e valor estimado retornados pela API, quando presentes.
- **Atratividade comercial:** preço, desconto e reputação, apenas se as fontes/semânticas forem confirmadas.
- **Atualidade e confiança:** idade, proveniência e completude dos dados.

O rótulo pode ser “Oportunidade em alta” ou “Boa comissão”, mas não “Poucos afiliados” quando isso não for medido.

### Evolução futura

Uma dimensão de concorrência poderá ser incorporada somente após uma fonte aprovada e metodologia auditável. Monitorar publicações públicas em redes sociais, quando permitido pelos termos e APIs dessas plataformas, é uma hipótese de pesquisa; visualizações ou quantidade de posts não devem ser confundidas com número total de afiliados.

## 7. Escopo de MVP recomendado

### Incluído
- Conectar a Shopee por credencial API autorizada, com verificação segura.
- Consultar feed/ofertas de produtos pela API.
- Exibir nome, imagem, preço, comissão, link e métricas de venda somente quando validadas.
- Filtrar/ordenar por categoria, preço, comissão e sinal de demanda nos limites da API.
- Atualizar diariamente dentro das quotas.
- Registrar última atualização, histórico, deduplicação e falhas.
- Mostrar claramente campos indisponíveis e períodos das métricas.

### Fora do compromisso inicial
- Contagem exata de afiliados que divulgam cada produto.
- Vendas mensais globais, até confirmar a janela do campo correspondente.
- Prometer comissão efetiva como valor garantido.
- Scraping, automação de navegador ou endpoints privados.
- Ranking que alegue “baixa concorrência” sem fonte mensurável.

## 8. Plano de validação técnica

1. Acessar o Portal de Afiliados Shopee Brasil e abrir a área Open API.
2. Confirmar se a conta tem credenciais App ID e Secret ou se precisa solicitar habilitação.
3. Ler a documentação/Explorer que aparece depois da autenticação.
4. Confirmar consultas, campos, período de `sales`, limites, paginação e geração de links.
5. Fazer uma consulta de teste de baixa escala com uma categoria ou palavra-chave.
6. Comparar os dados da API com o que aparece no Portal do Afiliado.
7. Documentar resultado, campos ausentes, quotas e permissões antes de iniciar integração de produção.

**Segurança:** o App Secret não deve ser enviado por chat, issue, commit ou formulário de texto do frontend. Quando houver tela de conexão, deve ser enviado diretamente ao backend por canal protegido e armazenado criptografado.
 
## 9. Referências

### Documentação oficial Shopee
- [API Access — Shopee Help Center](https://help.shopee.sg/portal/10/article/191702-API-Access) — a Shopee descreve as capacidades da Affiliate API, incluindo ofertas de produtos, short links e relatórios.
- [Portal Open API — Shopee Brasil](https://affiliate.shopee.com.br/open_api) — portal autenticado; conteúdo renderizado por JavaScript.
- [Recomendações de produtos para divulgação](https://help.shopee.com.br/portal/10/article/163038-Recomenda%C3%A7%C3%B5es-de-produtos-para-divulga%C3%A7%C3%A3o) — produtos mais vendidos nos últimos 30 dias e tendências de procura nos últimos 7 dias.
- [Como gerar links de Afiliado ou ID de produto](https://help.shopee.com.br/portal/10/article/128461-Passo%20a%20Passo%20para%20Gerar%20seus%20Links%20de%20Afiliado%20ou%20ID%20de%20produto) — ofertas e links no portal.
- [Conheça a Central do Afiliado](https://help.shopee.com.br/portal/10/article/127648-Conhe%C3%A7a-a-Central-do-Afiliado) — métricas de performance do afiliado.
- [Termos e Condições do Programa de Afiliados](https://help.shopee.com.br/portal/10/article/124094?seo=1) — regras de uso, scraping e comissões.

### Referência técnica secundária (não oficial)
- [Documentação da API de Afiliados — API Playground](https://www.affiliateshopee.com.br/documentacao) — descreve endpoint GraphQL e campos candidatos; usar apenas como guia para comparação com o Explorer oficial.
- [AffiMetrics — Conectar a Shopee](https://www.affimetrics.com/support/conectar-shopee) — descreve o fluxo de conexão via App ID e Secret; fonte de terceiro, não substitui confirmação no portal oficial.
