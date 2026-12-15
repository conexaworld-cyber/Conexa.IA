# Direção visual — Plataforma de Afiliados

## Objetivo

Criar uma experiência contemporânea, minimalista e sofisticada, que transmita clareza e confiança sem parecer um painel administrativo genérico. A interface deve tornar simples comparar oportunidades e iniciar a produção de conteúdo.

## Referência analisada

A referência fornecida foi [Lifemed](https://lifemed.ai/) e o PDF de cinco páginas anexado à conversa. A leitura visual do PDF identificou:

- **Página 1:** navegação discreta, headline central, bastante espaço em branco, elemento abstrato translúcido em tons suaves e bloco de métricas em cinza-claro.
- **Página 3:** seções com título e texto curto, imagem panorâmica de destaque e grupos de cartões com imagens.
- **Página 4:** cartões de benefícios e uma seção de confiança com blocos simples.
- **Página 5:** chamada final ampla, centralizada e com CTA escuro, seguida de rodapé enxuto.

Esses elementos são referências de linguagem visual. Não copiar logotipo, textos, imagens exclusivas, composição exata, marca ou componentes proprietários da Lifemed.

## Princípios para nossa interface

1. **Clareza primeiro:** toda tela deve responder rapidamente onde o usuário está, o que pode fazer e qual é a próxima ação.
2. **Minimalismo funcional:** manter respiro, mas não esconder métricas úteis nem obrigar o usuário a abrir vários detalhes para comparar produtos.
3. **Hierarquia consistente:** títulos objetivos; nomes e imagens dos produtos em primeiro plano; números relevantes com rótulos, unidades e período.
4. **Neutros como base:** superfícies claras, texto escuro, bordas sutis e cinzas suaves.
5. **Cor como acento:** lilás, azul e rosa em gradientes ou detalhes muito pontuais; não colorir cada card ou indicador.
6. **Movimento com propósito:** transições discretas; animação não deve atrasar tarefas frequentes.
7. **Responsividade real:** Garimpar precisa continuar comparável e legível em celular, não apenas reduzir o layout desktop.
8. **Acessibilidade:** contraste suficiente, foco visível, áreas de toque adequadas, rótulos explícitos e ausência de dependência exclusiva de cor.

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

## Tokens visuais provisórios

Os valores abaixo são uma hipótese inicial para prototipação, não uma identidade final. Validar contraste, acessibilidade e consistência no OpenDesign.

| Token | Valor provisório | Uso |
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

## Navegação

Em mobile, manter as três áreas principais na barra inferior fixa: **Garimpar**, **Gerar Imagem** e **Gerar Vídeo**. Em desktop, adaptar a navegação à largura da tela, preservando os mesmos nomes, ordem e hierarquia.

## Processo com OpenDesign

Antes de implementar componentes visuais importantes:

1. Abrir um brief com objetivo, público, fluxo e critérios de aceite.
2. Criar ou atualizar o design system da plataforma no OpenDesign.
3. Prototipar as três abas, começando por Garimpar.
4. Avaliar desktop e mobile, estados vazios e estados de erro.
5. Revisar clareza dos dados e hierarquia de ações.
6. Registrar decisões aprovadas neste repositório e só então levar o design para implementação.

O resultado final deve ter identidade própria. A referência serve para orientar simplicidade, espaço, ritmo e sofisticação — não para reproduzir uma página da Lifemed.
