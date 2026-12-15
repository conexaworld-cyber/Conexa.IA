# Implementação do workspace Luminar — referência VALMAX Pattern

## Decisão aprovada
Em 15 de dezembro de 2026, o responsável pelo produto definiu [Dashboard for E-Commerce — Pattern, VALMAX](https://dribbble.com/shots/27635257-Dashboard-for-E-Commerce-Pattern) como referência visual do workspace. A orientação é reproduzir a linguagem visual apresentada sem refinamentos ou reinterpretações; somente conteúdo e ações podem ser adaptados para a Luminar.

## Escopo implementado nesta etapa
- Nova rota estática `/workspace/`.
- Navegação entre Visão geral, Garimpar, Gerar Imagem e Gerar Vídeo.
- Composição baseada na referência: navegação superior, painel esquerdo, área visual central e painel direito.
- Paleta de workspace documentada e isolada dos tokens da landing/autenticação.
- Filtros de garimpo preparados na interface.
- Upload local e pré-visualização de imagem no módulo Gerar Imagem.
- Campos de estilo e roteiro no módulo Gerar Vídeo.
- Estados explícitos de integração e geração pendentes.

## Limitações deliberadas
- A API oficial Shopee ainda não foi autorizada/conectada; não são exibidos produtos reais, vendas, comissão, concorrência ou ranking.
- Autenticação e sessões continuam sem implementação. A rota é uma prévia estática do workspace, não uma área protegida.
- Provedor de geração de imagem/vídeo não está conectado; botões de geração permanecem desativados.
- O upload de imagem nesta etapa cria somente uma pré-visualização local no navegador.

## Critérios de aceite
- Landing, login, cadastro e recuperação de senha permanecem inalterados.
- O workspace segue a referência VALMAX e não incorpora a paleta lavanda/laranja da landing.
- Os quatro módulos podem ser acessados pela navegação superior.
- Nenhum indicador comercial apresenta valores inventados.
- Os blocos reorganizam-se em coluna em telas pequenas.
- Produção permanece intocada; implementação limitada à branch de preview.
