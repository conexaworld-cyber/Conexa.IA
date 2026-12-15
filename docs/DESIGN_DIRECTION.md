# Direção visual — Conexa IA

## Identidade da marca

O nome do produto é **Conexa IA**. O logo fornecido apresenta símbolo de elo/conexão em quadrado arredondado e wordmark “Conexa”, com variações para fundos claros e escuros. O material anexado contém textos explicativos; considerar somente os logotipos, conforme solicitado.

O logo deve ser usado como ativo de marca independente da paleta da interface. Não redesenhar, deformar, alterar proporções ou recolorir o logo. Usar a variante original compatível com o fundo. Solicitar os arquivos originais (SVG/PDF vetorial ou PNG transparente) antes da implementação de produção.

O link [Behance — Conexa: Building the Next Generation of Connectivity](https://www.behance.net/gallery/235919649/Conexa-Building-the-Next-Generation-of-Connectivity) é referência complementar para o logotipo. Não presumir autorização de uso de ativos hospedados por terceiros.

**Regra fundamental:** as cores amarelo-lima e verde-petróleo observadas no branding pertencem ao logotipo e não devem ser aplicadas ao website, aos componentes ou à interface do produto.

## Objetivo

Criar uma experiência contemporânea, minimalista e sofisticada, que transmita clareza e confiança sem parecer um painel administrativo genérico. A interface deve tornar simples comparar oportunidades e iniciar a produção de conteúdo.

## Referência visual

A Lifemed (site e PDF fornecidos anteriormente) é a referência de linguagem visual para o website e a aplicação. Aproveitar princípios de minimalismo, hierarquia tipográfica, espaço em branco, superfícies claras, blocos discretos e apresentação objetiva. Não copiar logotipo, textos, imagens exclusivas, composição exata, marca ou componentes proprietários da Lifemed.

## Princípios para nossa interface

1. **Clareza primeiro:** toda tela deve responder rapidamente onde o usuário está, o que pode fazer e qual é a próxima ação.
2. **Minimalismo funcional:** manter respiro, mas não esconder métricas úteis nem obrigar o usuário a abrir vários detalhes para comparar produtos.
3. **Hierarquia consistente:** títulos objetivos; nomes e imagens dos produtos em primeiro plano; números relevantes com rótulos, unidades e período.
4. **Neutros como base:** superfícies claras, texto escuro, bordas sutis e cinzas suaves.
5. **Acentos suaves:** lilás, azul e rosa podem ser usados em pequenos detalhes, gradientes discretos ou elementos decorativos; não colorir cada card ou indicador.
6. **Ações escuras:** botões primários e CTAs em tons escuros, com contraste e presença visual consistentes.
7. **Marca separada da UI:** aplicar o logotipo oficial em sua versão adequada ao fundo, sem reutilizar as cores do símbolo como cores de componentes.
8. **Movimento com propósito:** transições discretas; animação não deve atrasar tarefas frequentes.
9. **Responsividade real:** Garimpar precisa continuar comparável e legível em celular, não apenas reduzir o layout desktop.
10. **Acessibilidade:** contraste suficiente, foco visível, áreas de toque adequadas, rótulos explícitos e ausência de dependência exclusiva de cor.

## Aplicação às três abas

### Garimpar
- Área principal com título curto, resumo da última atualização e ação de atualizar quando permitida.
- Filtros e ordenação visíveis, podendo recolher-se em painel no celular.
- Cards com imagem original, nome, preço, demanda, concorrência, comissão e link.
- Comissão e score em destaque moderado; cada métrica com rótulo e contexto temporal.
- Fonte, confiança e atualização acessíveis sem poluir o card.
- Estados vazios, carregamento, falha de atualização e dados incompletos desenhados desde o início.

### Gerar Imagem
- Área de referência do produto claramente separada das opções criativas.
- Prompt fácil de editar, estilos apresentados visualmente e botão de geração evidente.
- Prévia com espaço suficiente para avaliar fidelidade do produto.
- Ações de gerar novamente, copiar prompt e baixar junto à prévia.

### Gerar Vídeo
- Fluxo dividido em etapas curtas: produto, estilo, narração/roteiro e geração.
- Configuração padrão 9:16, 720p, 8 segundos e MP4 mostrada sem exigir configuração avançada.
- Prévia vertical em destaque, com ações claras para gerar novamente e baixar.

## Tokens visuais da interface

Estes são os tokens da UI e permanecem separados das cores originais do logotipo.

| Token | Valor | Uso |
|---|---|---|
| Background | `#FAFAFB` | Fundo geral |
| Surface | `#F2F2F4` | Cards e painéis discretos |
| Surface elevated | `#FFFFFF` | Superfícies em primeiro plano |
| Text | `#17171A` | Texto principal |
| Muted | `#686873` | Texto secundário |
| Border | `#E6E6EA` | Divisórias e contornos |
| Accent lavender | `#BCA8F5` | Acentos suaves |
| Accent blue | `#91A7F5` | Acentos e gradientes |
| Accent pink | `#E9B9DE` | Acentos decorativos |
| Primary action | `#17171A` | Botões principais e CTA |

## Tipografia e componentes

- Preferir uma sans-serif contemporânea, de alta legibilidade, com poucos pesos.
- Usar títulos com escala expressiva, mas sem competir com os produtos.
- Evitar sombras pesadas, bordas grossas, excesso de pills e excesso de gradientes.
- Botões primários escuros; ações secundárias discretas.
- Cards com espaçamento interno consistente e alinhamento rigoroso de números.
- Ícones simples e consistentes.
- Logotipo em arquivo original e variante apropriada ao fundo, sem recolorização.

## Navegação

Em mobile, manter as três áreas principais na barra inferior fixa: **Garimpar**, **Gerar Imagem** e **Gerar Vídeo**. Em desktop, adaptar a navegação à largura da tela, preservando os mesmos nomes, ordem e hierarquia.

## Processo com OpenDesign

Antes de implementar componentes visuais importantes:

1. Abrir um brief com objetivo, público, fluxo e critérios de aceite.
2. Criar ou atualizar o design system da interface Conexa IA no OpenDesign, mantendo separados os tokens de UI e o ativo de marca.
3. Prototipar a landing page, login e cadastro; depois as três abas, começando por Garimpar.
4. Avaliar desktop e mobile, estados vazios e estados de erro.
5. Revisar clareza dos dados e hierarquia de ações.
6. Registrar decisões aprovadas neste repositório e só então levar o design para implementação.

O resultado final deve ter identidade própria. A Lifemed orienta o estilo do website e da aplicação; o logotipo Conexa identifica a marca, sem determinar as cores da interface.
