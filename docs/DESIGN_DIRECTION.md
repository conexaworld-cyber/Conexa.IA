# Direção visual — Conexa IA

## Referência visual oficial

O HTML aprovado em `public/index.html` passa a ser a **referência visual principal** da Conexa IA. As demais páginas públicas e futuras telas do workspace devem compartilhar sua linguagem visual. Não voltar automaticamente às propostas antigas baseadas em Lifemed nem misturar dois sistemas visuais.

A referência define uma estética editorial expressiva, com fundo lavanda, tipografia serifada nos títulos, sans-serif no corpo, acentos laranja, superfícies pretas e claras, atmosfera com luzes difusas, textura sutil, cartões de grande escala e movimento suave.

## Tokens oficiais da interface

| Token | Valor | Uso |
|---|---|---|
| Background | `#DAC9DF` | Fundo principal lavanda |
| Accent | `#FF4500` | Acentos, estados de destaque e detalhes |
| Dark surface | `#111111` | Cartões e superfícies escuras |
| Primary text | `#17171A` | Texto principal |
| Secondary text | `#495C7A` | Texto secundário sobre fundo claro |
| Light text | `#FFFFFF` | Texto sobre superfícies escuras |
| Border light | `rgba(23,23,26,.16)` | Divisórias e contornos sutis |

## Tipografia

- **Inter** para corpo, navegação, labels, botões e dados.
- **Playfair Display** para títulos expressivos e chamadas editoriais.
- Títulos com peso moderado, entrelinha compacta e uso pontual de itálico.
- Dados numéricos devem permanecer legíveis e alinhados; não sacrificar clareza por estilo.

## Linguagem visual e movimento

- Fundo lavanda `#DAC9DF` como base da experiência pública.
- Acentos laranja `#FF4500`, inclusive em halos e detalhes interativos.
- Cartões alternando superfícies laranja e preto, conforme a hierarquia de cada seção.
- Gradientes radiais e formas luminosas desfocadas como elementos atmosféricos.
- Textura de ruído discreta, sem prejudicar legibilidade.
- Entradas progressivas com `IntersectionObserver`, flutuação lenta de elementos decorativos e parallax sutil.
- Navegação fixa que reduz sua altura e recebe transparência/desfoque ao rolar.
- Respeitar `prefers-reduced-motion`; movimentos decorativos não podem bloquear conteúdo ou interação.
- Manter o mesmo caráter no mobile, reorganizando os blocos sem substituir a direção visual.

## Aplicação por área

### Landing page
Seguir diretamente o HTML aprovado em `public/index.html`. Preservar composição, paleta, tipografia, gradientes, cartões, animações e ritmo editorial. Alterar textos, links e conteúdo funcional somente quando necessário para a Conexa IA.

### Login, cadastro e recuperação
Usar o mesmo fundo lavanda, Inter + Playfair Display, detalhes laranja, superfícies escuras e halos atmosféricos. Formulários devem continuar legíveis e simples, sem reintroduzir a paleta anterior.

### Workspace — Garimpar, Gerar Imagem e Gerar Vídeo
Aplicar a mesma linguagem visual ao produto interno, adaptando a intensidade decorativa à tarefa:
- Manter a paleta e tipografia oficiais.
- Usar cartões pretos/laranja como superfícies de destaque, não como decoração indiscriminada.
- Preservar espaço e hierarquia para imagens de produtos, filtros e métricas.
- Priorizar contraste, leitura rápida e comparação de dados.
- Navegação principal deve identificar claramente Garimpar, Gerar Imagem e Gerar Vídeo.
- No mobile, reorganizar controles e cartões em coluna, sem rolagem horizontal para comparar métricas.

### Garimpar
- Produtos, imagens e métricas são o conteúdo central.
- Filtros e ordenação precisam ser fáceis de localizar.
- Vendas, comissão, concorrência e score só podem aparecer quando houver fonte válida; identificar período, origem e atualização.
- Estados vazio, carregando, erro e dados incompletos devem usar a mesma linguagem visual.

### Gerar Imagem e Gerar Vídeo
- Preservar a identidade visual sem competir com a prévia do conteúdo.
- Separar claramente produto de origem, prompt, parâmetros e resultado.
- Ações primárias em superfície escura; acentos laranja para foco e status.
- Respeitar a fidelidade da imagem original do produto.

## Identidade do logotipo

O logotipo Conexa é um ativo independente. Preservar arquivo, proporções, cores e variantes originais; não recolorir nem deformar. As cores próprias do logo não definem a paleta da interface. Não usar o logo como fonte de tokens de UI.

## Acessibilidade e responsividade

- Contraste suficiente em lavanda, laranja e superfícies pretas.
- Foco visível e labels associados a todos os campos.
- Áreas de toque confortáveis.
- Não depender apenas de cor para estados.
- Suporte a movimento reduzido.
- Validar larguras mobile, tablet e desktop.
- Em telas de dados, manter métricas comparáveis sem overflow horizontal.

## Integridade do produto

- Nunca inventar dados de vendas, comissão, preço, concorrência ou popularidade.
- Distinguir dados oficiais, observados, estimados, indisponíveis e desatualizados.
- A integração oficial Shopee continua sendo a fonte prioritária quando autorizada.
- Não afirmar que login, cadastro ou geração de mídia funcionam enquanto os respectivos serviços não estiverem implementados.

## Processo de implementação

1. Usar `public/index.html` como referência visual aprovada.
2. Manter tokens compartilhados em `public/reference-design.css` e neste documento.
3. Adaptar as telas existentes sem misturar folhas de estilo antigas.
4. Criar o workspace e suas três áreas sob esta direção visual, começando por Garimpar.
5. Validar desktop, tablet, mobile, acessibilidade e estados de dados.
6. Manter alterações em branch de preview até validação do responsável pelo produto.
