# Luminar — Design System

> As referências visuais são separadas por área: a landing e a autenticação preservam a identidade pública Luminar; o workspace usa a referência VALMAX aprovada pelo responsável pelo produto.

## Identidade da marca
- Produto: **Luminar**.
- Preservar o logotipo original, suas proporções, cores e variantes.
- O logo é um ativo independente e não define as cores da interface.
- Não redesenhar, distorcer ou recolorir o logo.

## Áreas públicas — landing e autenticação

| Token | Valor | Uso |
|---|---|---|
| Background | `#DAC9DF` | Fundo lavanda principal |
| Accent | `#FF4500` | Acentos, destaques e detalhes interativos |
| Dark surface | `#111111` | Cartões e superfícies escuras |
| Primary text | `#17171A` | Texto principal |
| Secondary text | `#495C7A` | Texto secundário em fundo claro |
| Light text | `#FFFFFF` | Texto sobre superfícies escuras |
| Border | `rgba(23,23,26,.16)` | Divisórias e contornos |

## Workspace — referência VALMAX Pattern

Referência visual aprovada: [Dashboard for E-Commerce — Pattern, VALMAX](https://dribbble.com/shots/27635257-Dashboard-for-E-Commerce-Pattern), de Vlad Bahatskyi.

**Regra de fidelidade:** reproduzir a composição e a linguagem visual apresentadas na referência sem refinamentos, reinterpretações, recoloração ou elementos decorativos adicionais. Adaptar apenas conteúdo, rótulos, estados e ações para os fluxos da Luminar.

| Token | Valor | Uso |
|---|---|---|
| Canvas / sand | `#D2C8BD` | Fundo externo |
| Paper / ivory | `#EEEDE6` | Superfície principal |
| Surface | `#F8F7F2` | Painéis |
| Ink | `#1E1815` | Texto principal e ações escuras |
| Muted | `#A3978B` | Rótulos |
| Muted strong | `#A4998E` | Divisórias e apoio |
| Accent | `#D03A20` | Destaques |
| Gold | `#D99A48` | Indicadores auxiliares |
| Blush | `#DAAD9E` | Detalhes sutis |

### Estrutura visual do workspace
- Navegação horizontal no topo, marca central e ações de busca/contexto à direita.
- Painel esquerdo para informações do produto, filtros ou origem do conteúdo.
- Área central para produto, resultados ou prévia criativa.
- Painel direito para desempenho, preço/comissão, publicação ou configurações.
- Manter densidade, espaçamento, hierarquia e superfícies simples da referência.
- Em telas menores, empilhar os três blocos mantendo a mesma linguagem visual.

## Tipografia
- Áreas públicas: **Inter** para corpo, navegação e dados; **Playfair Display** para títulos editoriais.
- Workspace: **Inter** em hierarquia compacta, seguindo a referência VALMAX.

## Componentes do produto
- **Visão geral**: estado do workspace, acesso às três áreas e visão resumida do fluxo.
- **Garimpar**: filtros, resultados, métricas, origem e atualização dos dados.
- **Gerar Imagem**: referência do produto, upload, prompt, opções criativas e prévia.
- **Gerar Vídeo**: produto, upload, estilo, roteiro/narração, parâmetros e prévia vertical.
- Navegação principal identifica Visão geral, Garimpar, Gerar Imagem e Gerar Vídeo.

## Integridade dos dados e mídia
- Nunca inventar vendas, comissão, preço, concorrência ou popularidade.
- Identificar origem, período, horário e natureza dos dados.
- O produto original é a referência para qualquer imagem/vídeo gerado; não inventar características ou atributos.
- Diferenciar funcionalidades implementadas de protótipos.
- Enquanto integrações estiverem pendentes, mostrar estados vazios e indicadores sem valores fictícios.

## Acessibilidade
Contraste adequado, foco visível, labels semânticos, áreas de toque confortáveis, estados que não dependam apenas de cor e suporte a movimento reduzido.
