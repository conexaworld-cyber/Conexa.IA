# Brief de design — Website de apresentação e login

> Status: proposta inicial para validação no OpenDesign. Nome definido como **Conexa IA**; protótipos e autenticação ainda não implementados.

## Objetivo

Criar a primeira experiência pública da plataforma de garimpo e criação de conteúdo para afiliados Shopee. A landing page deve explicar rapidamente o valor do produto e conduzir o visitante ao cadastro ou login. Qualquer pessoa poderá criar uma conta, sem necessidade de convite.

## Referências visuais

- Lifemed (site e PDF): inspiração de minimalismo, hierarquia tipográfica forte, espaço em branco, superfícies claras, cartões discretos e apresentação objetiva. Não reproduzir marca, textos, imagens ou composições exclusivas.
- Branding Conexa anexado e [projeto no Behance](https://www.behance.net/gallery/235919649/Conexa-Building-the-Next-Generation-of-Connectivity): referência exclusivamente para o logotipo Conexa e suas variações, conforme solicitado pelo responsável pelo produto.

## Identidade da marca

- Nome de exibição: **Conexa IA**.
- Usar o logotipo Conexa fornecido pelo responsável pelo produto: símbolo de conexão em quadrado arredondado e wordmark “Conexa”.
- Considerar somente os logotipos e suas variações; ignorar os textos explicativos da prancha de branding.
- **As cores do branding pertencem ao logotipo. Não usar a paleta amarelo-lima/verde-petróleo como paleta visual do website ou da aplicação.**
- Não redesenhar, distorcer, alterar proporções ou recolorir o logo. Usar a versão do logotipo adequada ao fundo, preservando seus arquivos e cores originais.
- Solicitar os arquivos originais vetoriais (SVG/PDF) ou PNG transparente para a implementação final, se ainda não estiverem disponíveis.

## Direção visual do website e da aplicação

Manter a direção visual minimalista que já estava planejada a partir da referência Lifemed. A identidade do logotipo e o design da interface são camadas distintas.

- Fundo geral branco suave ou cinza muito claro.
- Superfícies brancas e painéis em cinza muito claro.
- Texto principal quase preto e texto secundário em cinza neutro.
- Bordas finas e discretas.
- Acentos suaves em lilás, azul e rosa, usados com moderação.
- CTAs e ações primárias em tons escuros, com bom contraste.
- Bastante espaço em branco, hierarquia tipográfica clara e cartões objetivos.
- O logotipo deve ser inserido como ativo de marca, sem transformar suas cores em tokens de interface.

## 1. Landing page

### Navegação superior
- Logo Conexa IA à esquerda, usando a variante compatível com o fundo.
- Links âncora: Como funciona, Recursos e Para afiliados.
- Ações à direita: Entrar (secundária) e Criar minha conta (primária).
- Em mobile, navegação compacta com menu acessível e CTA de cadastro visível.

### Hero
- Eyebrow: "Mais inteligência para divulgar melhor".
- Headline sugerida: "Encontre produtos com potencial. Crie conteúdo que chama atenção."
- Texto de apoio: "Descubra oportunidades na Shopee e transforme produtos em conteúdo para divulgar — em um só lugar."
- CTA primário: "Criar minha conta".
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
- CTA final para criar uma conta gratuitamente, quando a política comercial e os termos estiverem definidos.
- Rodapé enxuto com links institucionais, contato e termos/privacidade quando existirem.

## 2. Tela de login

### Estrutura
- Layout em duas áreas no desktop: formulário em superfície clara e painel visual complementar, seguindo a linguagem limpa da landing page.
- Em mobile, formulário em coluna única, sem elementos decorativos que prejudiquem o foco.
- Usar o logotipo Conexa em variante adequada ao fundo, sem aplicar suas cores à interface.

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

O cadastro é aberto: qualquer visitante pode criar uma conta.

- Cadastro com nome, e-mail e senha.
- Confirmação de e-mail, se exigida pelo provedor de autenticação.
- Recuperação de senha.
- Aceite dos termos e política de privacidade antes da ativação da conta.
- Link de retorno para login para quem já possui uma conta.

A implementação da autenticação deverá ser uma etapa separada, com provedor, persistência, proteção de rotas, sessão, recuperação e políticas de segurança definidos. O protótipo não deve sugerir que essas funções já existem.

## 4. Responsividade e acessibilidade

- Projetar larguras mobile, tablet e desktop.
- Garantir navegação por teclado, foco visível, labels associados, contraste adequado e mensagens de erro compreensíveis.
- Respeitar preferência por movimento reduzido.
- Evitar carrosséis automáticos, animações pesadas e dependência de cor para comunicar estados.

## 5. Critérios de aceite do protótipo

- A proposta de valor é compreendida rapidamente sem exigir rolagem longa.
- O CTA principal de cadastro é identificável e consistente.
- Landing, login e cadastro compartilham a mesma linguagem visual.
- A conta pode ser criada por qualquer visitante, sem convite.
- O logotipo mantém proporções, cores originais e legibilidade nas variantes clara e escura.
- As cores do logotipo não são reutilizadas como paleta da interface.
- O layout funciona em celular e desktop sem overflow horizontal.
- Conteúdo demonstrativo está identificado como ilustrativo.
- Nenhuma métrica, integração ou autenticação é apresentada como funcional sem implementação.

## 6. Próxima sequência

1. Obter os arquivos oficiais do logo em vetor/PNG transparente, se ainda não estiverem disponíveis.
2. Criar no OpenDesign o fluxo e protótipos desktop/mobile da landing, cadastro e login.
3. Revisar hierarquia, conteúdo, acessibilidade e responsividade.
4. Registrar decisões aprovadas no design system.
5. Só então implementar as telas no repositório da aplicação.
6. Implementar autenticação real em uma etapa própria, com cadastro aberto e controles de segurança adequados.
