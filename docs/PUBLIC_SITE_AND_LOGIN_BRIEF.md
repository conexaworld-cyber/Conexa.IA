# Brief de design — Website de apresentação e login

 > Status: proposta inicial para validação no OpenDesign. Marca definida como **Conexa IA**; protótipos e autenticação ainda não implementados.

## Objetivo

Criar a primeira experiência pública da plataforma de garimpo e criação de conteúdo para afiliados Shopee. A landing page deve explicar rapidamente o valor do produto e conduzir o visitante ao cadastro/login. A tela de autenticação deve manter a mesma linguagem visual, com foco em simplicidade e confiança.

## Referências visuais

- Lifemed (site e PDF): inspiração de minimalismo, hierarquia tipográfica, espaço em branco e objetividade; não reproduzir marca, textos, imagens ou composições.
- Branding Conexa anexado e [projeto no Behance](https://www.behance.net/gallery/235919649/Conexa-Building-the-Next-Generation-of-Connectivity): usar a identidade de logo apresentada pelo usuário como direção da marca Conexa IA; ignorar os textos explicativos do material.

## Identidade da marca

- Nome de exibição: **Conexa IA**.
- Usar o logotipo Conexa fornecido pelo responsável pelo produto: símbolo de conexão em quadrado arredondado e wordmark “Conexa”.
- O material anexado apresenta variações positiva e negativa. Considerar apenas os logotipos, ignorando os textos explicativos da prancha.
- Direção cromática observada: fundo verde-petróleo/carvão escuro, símbolo amarelo-lima/neon e wordmark cinza-claro; usar variantes monocromáticas conforme o fundo.
- Não redesenhar, distorcer, alterar proporções ou recolorir o logo. Solicitar os arquivos originais vetoriais (SVG/PDF) ou PNG transparente para produção.
- O Behance é referência complementar, não autorização para reutilizar ativos de terceiros.

## Direção visual do website

Combinar a marca escura e o acento amarelo-lima com uma interface sofisticada e limpa. Lima é cor de ação e destaque, não de grandes áreas de fundo. Usar superfícies claras, texto carvão, áreas de contraste verde-petróleo e CTAs com lima e texto escuro. Os acentos lilás/rosa/azul da referência Lifemed deixam de ser a paleta primária.

## 1. Landing page

### Navegação superior
- Logo Conexa IA à esquerda.
- Links âncora: Como funciona, Recursos e Para afiliados.
- Ações à direita: Entrar (secundária) e Começar agora (primária).
- Em mobile, navegação compacta com menu acessível e CTA de entrada visível.

### Hero
- Eyebrow: "Mais inteligência para divulgar melhor".
- Headline sugerida: "Encontre produtos com potencial. Crie conteúdo que chama atenção."
- Texto de apoio: "Descubra oportunidades na Shopee e transforme produtos em conteúdo para divulgar — em um só lugar."
- CTA primário: "Começar agora".
- CTA secundário: "Conhecer a plataforma".
- Composição visual original: mockup abstrato do produto digital mostrando uma lista de oportunidades e uma prévia de conteúdo. Usar dados explicitamente demonstrativos, sem simular métricas reais da Shopee como se fossem dados ao vivo.

### Seção de proposta de valor
Três passos em cartões simples:
1. Garimpe: descubra produtos e compare sinais de procura, comissão e concorrência quando os dados estiverem disponíveis.
2. Crie imagens: prepare peças promocionais com apoio de IA.
3. Produza vídeos: planeje vídeos curtos para apresentar produtos.

### Seção de destaque do Garimpar
- Apresentar Garimpar como o núcleo do produto.
- Exibir um mockup ilustrativo de cards e filtros.
- Deixar claro que métricas dependem de fontes autorizadas e podem variar conforme disponibilidade.
- Não afirmar que a contagem de afiliados concorrentes já está disponível.

### Seção de criação de conteúdo
- Mostrar Gerar Imagem e Gerar Vídeo como etapas seguintes do fluxo.
- Destacar a preservação da aparência real do produto como princípio.
- Não prometer geração ou fidelidade perfeita antes da validação dos provedores.

### Chamada final e rodapé
- CTA final objetivo para criar conta/entrar na lista de acesso, conforme a estratégia de lançamento definida.
- Rodapé enxuto com links institucionais, contato e termos/privacidade quando existirem.

## 2. Tela de login

### Estrutura
- Layout em duas áreas no desktop: formulário em superfície clara e painel visual abstrato complementar.
- Em mobile, formulário em coluna única, sem elementos decorativos que prejudiquem o foco.
- Mesmo logo Conexa IA e mesmos tokens da landing page; no desktop, painel visual pode usar fundo escuro e detalhes lima.

### Campos e ações
- E-mail.
- Senha com opção de mostrar/ocultar.
- "Esqueci minha senha".
- Botão primário "Entrar".
- Link "Ainda não tem uma conta? Criar conta".
- Opção de login social somente se um provedor for escolhido e implementado; não desenhar botões falsos como se funcionassem.

### Estados
- Inicial.
- Campo obrigatório/inválido.
- Credenciais incorretas.
- Enviando/carregando.
- Recuperação de senha solicitada.
- Sucesso e redirecionamento.
- Erro de rede/serviço indisponível.

## 3. Cadastro e recuperação

Embora o primeiro recorte visual seja landing + login, mapear também:
- Cadastro com nome, e-mail e senha.
- Confirmação de e-mail, se exigida pelo provedor.
- Recuperação de senha.
- Termos e política de privacidade antes da ativação de contas.

A implementação da autenticação deverá ser uma etapa separada, com provedor, persistência, proteção de rotas, sessão, recuperação e políticas de segurança definidos. O protótipo não deve sugerir que essas funções já existem.

## 4. Responsividade e acessibilidade

- Projetar larguras mobile, tablet e desktop.
- Garantir navegação por teclado, foco visível, labels associados, contraste adequado e mensagens de erro compreensíveis.
- Respeitar preferência por movimento reduzido.
- Evitar carrosséis automáticos, animações pesadas e dependência de cor para comunicar estados.

## 5. Critérios de aceite do protótipo

- A proposta de valor é compreendida rapidamente sem exigir rolagem longa.
- O CTA principal é identificável e consistente.
- Landing e login compartilham a mesma identidade visual.
- O layout funciona em celular e desktop sem overflow horizontal.
- Conteúdo demonstrativo está identificado como ilustrativo.
- Nenhuma métrica, integração ou autenticação é apresentada como funcional sem implementação.
- A identidade Conexa IA deve ser aplicada sem alterar o logo; estratégia de cadastro deve ser definida antes de ativar CTAs.

## 6. Próxima sequência

1. Obter arquivos oficiais do logo em vetor/PNG transparente e validar códigos de cor; definir estratégia de acesso (cadastro aberto ou convite/lista de espera).
2. Criar no OpenDesign o fluxo e protótipos desktop/mobile da landing e login.
3. Revisar hierarquia, conteúdo, acessibilidade e responsividade.
4. Registrar decisões aprovadas no design system.
5. Só então escolher a stack e implementar as telas no repositório da aplicação.
6. Implementar autenticação real em uma etapa própria, sem misturar credenciais com o protótipo visual.
