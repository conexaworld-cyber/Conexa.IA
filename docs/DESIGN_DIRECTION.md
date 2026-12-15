# Direção visual — Luminar

## Referências visuais por área

A Luminar mantém referências visuais distintas e intencionais para as áreas públicas e para o workspace.

- **Landing page, login, cadastro e recuperação de senha:** usar o HTML aprovado em `public/index.html` e os tokens públicos lavanda/laranja/escuro descritos abaixo.
- **Workspace:** usar, sem refinamentos ou reinterpretações visuais, a referência escolhida pelo responsável pelo produto: [Dashboard for E-Commerce — Pattern, VALMAX](https://dribbble.com/shots/27635257-Dashboard-for-E-Commerce-Pattern), shot de Vlad Bahatskyi. A implementação deve reproduzir a composição, a hierarquia, a paleta, o espaçamento, a densidade e o caráter visual dessa referência. Adaptar somente os textos, dados e ações necessários à Luminar.

Não misturar as duas paletas dentro do workspace. A identidade verbal e o nome Luminar permanecem; a interface interna segue a referência VALMAX.

## Tokens das áreas públicas

| Token | Valor | Uso |
|---|---|---|
| Background | `#DAC9DF` | Fundo principal da landing e autenticação |
| Accent | `#FF4500` | Acentos e detalhes nas áreas públicas |
| Dark surface | `#111111` | Superfícies escuras nas áreas públicas |
| Primary text | `#17171A` | Texto principal |
| Secondary text | `#495C7A` | Texto secundário sobre fundo claro |
| Light text | `#FFFFFF` | Texto sobre superfícies escuras |
| Border light | `rgba(23,23,26,.16)` | Divisórias e contornos |

## Tokens do workspace — VALMAX Pattern

| Token | Valor | Uso |
|---|---|---|
| Canvas / sand | `#D2C8BD` | Fundo externo e base da composição |
| Paper / ivory | `#EEEDE6` | Superfície principal |
| Surface | `#F8F7F2` | Painéis e áreas de conteúdo |
| Ink | `#1E1815` | Texto principal e botões escuros |
| Muted | `#A3978B` | Rótulos e texto secundário |
| Muted strong | `#A4998E` | Divisórias e texto de apoio |
| Accent | `#D03A20` | Ações e indicadores de destaque |
| Gold | `#D99A48` | Estados auxiliares e sinalizações |
| Blush | `#DAAD9E` | Detalhes sutis |

A referência VALMAX apresenta composição de navegação horizontal no topo, marca central, busca e controles à direita; um painel de informações e atributos à esquerda; área visual do produto no centro; e painel de desempenho, preço/comissão e publicação à direita. Preservar essa gramática de layout. Não adicionar halos, ruído, gradientes atmosféricos, cartões editoriais, animações decorativas ou cores da landing page ao workspace.

## Tipografia

- **Áreas públicas:** Inter para corpo, navegação, labels e dados; Playfair Display para títulos expressivos.
- **Workspace:** Inter, com hierarquia compacta, pesos moderados e foco na legibilidade operacional, conforme a referência visual.

## Aplicação por área

### Landing page e autenticação
Preservar o HTML aprovado e a linguagem visual pública: fundo lavanda, acento laranja, superfícies escuras, gradientes atmosféricos, textura sutil e animações suaves. Respeitar `prefers-reduced-motion`.

### Workspace — Garimpar, Gerar Imagem e Gerar Vídeo
- Referência visual obrigatória: VALMAX Pattern, sem refinamento visual adicional.
- Navegação horizontal superior com acesso a Visão geral, Garimpar, Gerar Imagem e Gerar Vídeo.
- Manter a estrutura de três áreas: painel lateral de informações/filtros, visualização principal e painel de métricas/configurações.
- Em Garimpar, apresentar filtros à esquerda, resultados na área principal e critérios/estado dos dados à direita.
- Em Gerar Imagem e Gerar Vídeo, manter a mesma composição, substituindo somente os campos e a prévia conforme a tarefa.
- Em telas menores, reorganizar os mesmos blocos em coluna, sem criar uma linguagem visual alternativa.
- Estados vazio, carregando, erro, integração pendente e dados incompletos devem permanecer dentro da mesma estética.
- Não mostrar números fictícios. Enquanto a API Shopee estiver pendente, identificar dados como indisponíveis e manter métricas sem valor.

## Identidade do logotipo

O logotipo Luminar é um ativo independente. Preservar arquivo, proporções, cores e variantes originais; não recolorir nem deformar. A marca pode aparecer na navegação do workspace sem alterar a paleta VALMAX.

## Acessibilidade e responsividade

- Contraste suficiente dentro da paleta VALMAX.
- Foco visível e labels associados a todos os campos.
- Áreas de toque confortáveis.
- Não depender apenas de cor para estados.
- Suporte a movimento reduzido.
- Validar larguras mobile, tablet e desktop.

## Integridade do produto

- Nunca inventar dados de vendas, comissão, preço, concorrência ou popularidade.
- Distinguir dados oficiais, observados, estimados, indisponíveis e desatualizados.
- A integração oficial Shopee continua sendo a fonte prioritária quando autorizada.
- Não afirmar que login, cadastro, sessão, geração de mídia ou atualização diária funcionam enquanto os respectivos serviços não estiverem implementados.

## Processo de implementação

1. Landing e autenticação seguem a referência pública aprovada.
2. Workspace segue exatamente a referência VALMAX definida pelo responsável pelo produto.
3. Adaptar os textos, dados e ações sem alterar a linguagem visual escolhida.
4. Validar desktop, tablet, mobile, acessibilidade e estados de dados.
5. Manter alterações em branch de preview até validação do responsável pelo produto.
