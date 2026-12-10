# Modelo de dados da página de Bio Links

`src/config.ts` exporta um objeto estático que satisfaz `SiteConfig`. Os contratos e as interfaces de props são declarados em `src/types.ts`. A configuração é pública e os valores são lidos na montagem da tela e na exportação web.

## SiteConfig

| Campo | Tipo | Regra |
|---|---|---|
| `profile` | `Profile` | Um perfil por publicação. |
| `links` | `readonly LinkItem[]` | A ordem do array define a ordem dos botões principais. Aceita lista vazia. |
| `socialLinks?` | `readonly LinkItem[]` | A ordem do array define a ordem do grupo social. Omitir ou deixar vazio oculta o grupo. |
| `theme` | `Theme` | `{}` usa todos os padrões. Campos fornecidos substituem seu token correspondente. |
| `meta` | `Meta` | Uma configuração de metadados para a rota `/`. |

## Profile

| Campo | Tipo | Regra |
|---|---|---|
| `name` | `string` | Nome exibido e usado no JSON-LD. Obrigatório e não vazio. |
| `handle` | `string` | Identificador público com `@`, sem espaços, exibido como configurado. |
| `bio` | `string` | Texto curto obrigatório. Deve permanecer legível em mais de uma linha. |
| `avatarUrl?` | `string` | URL HTTPS absoluta para imagem remota. Omissão seleciona `src/assets/avatar.jpg`. |
| `avatarAlt` | `string` | Descrição obrigatória da imagem informativa que será usada, inclusive quando for a imagem distribuída. |
| `location?` | `string` | Localidade pública em texto, por exemplo `Recife, PE`. Se fornecida, deve ser não vazia. |
| `kind` | `'person' \| 'organization'` | Seleciona `Person` ou `Organization` em `ProfilePage.mainEntity`. |

O avatar tem estados de carregamento, exibição e falha para a fonte selecionada. Em falha, a área reservada passa a mostrar até duas iniciais do nome. O nome adjacente permanece acessível. Alterar a fonte reinicia o estado da imagem. A localidade alimenta o texto visível e `ProfilePage.contentLocation.name` quando fornecida.

## LinkItem

| Campo | Tipo | Regra |
|---|---|---|
| `id` | `string` | Identificador estável, não vazio e único entre os links das duas listas. |
| `title` | `string` | Título não vazio. Exibido no botão principal. |
| `url` | `string` | Destino HTTP ou HTTPS absoluto, com hostname e sem credenciais. |
| `icon` | `IoniconName` | Derivado de `ComponentProps<typeof Ionicons>['name']` da entrada raiz de `@react-native-vector-icons/ionicons`. |
| `accessibilityLabel` | `string` | Rótulo que descreve o propósito. Deve incluir o título quando ele for visível. |
| `highlighted?` | `boolean` | Seleciona a aparência primária quando verdadeiro, inclusive no grupo social. |

O agrupamento vem da lista que contém o item. Usa-se o mesmo contrato para os dois grupos. Cada ativação usa a URL daquele item, e falhas de abertura nativa deixam o perfil disponível.

## Theme

Todos os grupos e campos de `Theme` são opcionais. A resolução aplica cada override ao campo correspondente e conserva os padrões dos demais campos.

| Grupo | Campos propostos | Fonte dos padrões |
|---|---|---|
| `colors?` | `primary`, `background`, `text`, `mutedText` | `primary`, `canvas`, `ink`, `ink-muted` |
| `buttons?` | `standard?` e `highlighted?`, cada um com `background?` e `text?` | `surface-1` e `ink` no padrão. A variante destacada herda a cor primária resolvida e `on-primary`. |
| `typography?` | `displayFontFamily`, `textFontFamily`, `nameSize`, `bodySize`, `buttonSize` | Fallbacks tipográficos e métricas de `headline`, `body` e `button` |
| `spacing?` | `pagePadding`, `profileGap`, `linkGap`, `sectionGap` | `md`, `sm`, `xs`, `lg`, respectivamente |

Cores personalizadas usam `#RRGGBB` opaco para a mesma interpretação e cálculo de contraste nos três alvos. Medidas tipográficas são finitas e positivas e espaçamentos são finitos e não negativos. A conversão de métricas do design system para React Native usa tamanhos numéricos e calcula `lineHeight` a partir do tamanho efetivo e do multiplicador do papel tipográfico. A revisão confirma o tema editado com quebra de linha, escala de texto e alvos de toque. As famílias personalizadas devem estar disponíveis na plataforma ou cair no fallback do sistema.

O validador compara pares resultantes de texto e fundo, o contraste dos ícones que carregam informação e os indicadores de estado controlados pelo tema. O contraste de um foco fornecido pelo navegador é conferido no navegador. O diagnóstico identifica o par, o estado, a relação encontrada e o mínimo exigido. Ver [design-system.md](../../design-system.md) para os padrões e propostas de ajuste.

## Meta

| Campo | Tipo | Regra |
|---|---|---|
| `title` | `string` | Título não vazio, coerente com o perfil. |
| `description` | `string` | Descrição não vazia, coerente com o perfil. |
| `ogImage?` | `string` | URL HTTPS absoluta para uma imagem de compartilhamento pública. Quando presente, requer a URL pública da publicação no ambiente do build. |

O JSON-LD deriva de `Profile`. A URL pública `BIO_LINKS_SITE_URL` pertence à configuração de publicação e fica fora de `SiteConfig`. A validação usa os mesmos contratos e tokens da tela. Valida sintaxe e esquemas das URLs sem depender de acesso de rede, e o ensaio da publicação confirma que os destinos e imagens representativos ficam acessíveis.

## Responsabilidades e props

- `Index` lê os dados, resolve o tema e compõe a tela. `index.tsx` delega a rota à tela.
- `ProfileCardProps` recebe perfil e tema resolvido. `LinkListProps` e `SocialIconsProps` recebem os respectivos arrays e o tema resolvido.
- `LinkButtonProps` é a união discriminada das interfaces `ListLinkButtonProps` e `SocialLinkButtonProps`. Ambas recebem o item e o tema resolvido. O discriminante seleciona composição com título ou só ícone.
- As interfaces de props do documento HTML e de outros componentes que recebam props ficam em `src/types.ts`. Processos de build e validação de dados ficam fora dos componentes de apresentação.
