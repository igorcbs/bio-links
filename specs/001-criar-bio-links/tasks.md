---

description: "Tarefas de implementação da página de Bio Links"
---

# Tarefas da página de Bio Links

**Referências** — [Especificação](spec.md), [plano](plan.md), [pesquisa](research.md), [modelo de dados](data-model.md), [contrato da página e da publicação](contracts/page-build.md) e [guia de validação](quickstart.md). A [constituição](../../.specify/memory/constitution.md) e o [design system](../../design-system.md) orientam a implementação e o aceite.

**Formato** — `- [ ] Tnnn [P?] [USn?] Descrição`. Os caminhos partem da raiz do projeto. `[P]` indica tarefas com arquivos distintos que podem começar juntas quando os pré-requisitos indicados estiverem concluídos. As verificações de aceite usam os cenários manuais da especificação.

## Fase 1 — Preparação

- [X] T001 Confirme o Node compatível a partir de 22.18 e o SDK comum às instalações do Expo Go no Android e no iPhone. Abra pelo QR Code um projeto mínimo com o SDK candidato do `specs/001-criar-bio-links/research.md`, usando um `package.json` provisório, e registre as versões e o resultado conforme `specs/001-criar-bio-links/quickstart.md`.
- [X] T002 Inicialize o projeto com o SDK confirmado. Alinhe Expo Router, React, React Native, React Native Web, React DOM, `expo-font` e os pares necessários pelo Expo, instale `@react-native-vector-icons/ionicons` e fixe a combinação em `package.json` e `package-lock.json`. Defina `main: "expo-router/entry"`, `start` como `expo start --go` e `typecheck` como `tsc --noEmit` em `package.json`.
- [X] T003 [P] Configure `tsconfig.json` a partir da base do Expo com `compilerOptions.strict: true`, sem emissão e com a verificação de todos os arquivos TypeScript da aplicação.
- [X] T004 [P] Configure `expo.web.output = "static"` e o Expo Router em `app.config.ts`. Implemente o layout raiz funcional com `Slot` em `src/app/_layout.tsx`.

## Fase 2 — Fundação compartilhada

- [X] T005 Tipifique a configuração em `src/types.ts` com [SiteConfig.profile, SiteConfig.links, SiteConfig.socialLinks, SiteConfig.theme e SiteConfig.meta](data-model.md#siteconfig), [Profile.name, Profile.handle, Profile.bio, Profile.avatarUrl, Profile.avatarAlt, Profile.location e Profile.kind](data-model.md#profile), [LinkItem.id, LinkItem.title, LinkItem.url, LinkItem.icon, LinkItem.accessibilityLabel e LinkItem.highlighted](data-model.md#linkitem) e [Meta.title, Meta.description e Meta.ogImage](data-model.md#meta). Derive `IoniconName` da prop `name` de `Ionicons` da entrada raiz do pacote por meio de um import de tipo.
- [X] T006 Complete `src/types.ts` com [Theme.colors, Theme.colors.primary, Theme.colors.background, Theme.colors.text e Theme.colors.mutedText](data-model.md#theme), [Theme.buttons, Theme.buttons.standard, Theme.buttons.standard.background, Theme.buttons.standard.text, Theme.buttons.highlighted, Theme.buttons.highlighted.background e Theme.buttons.highlighted.text](data-model.md#theme), [Theme.typography, Theme.typography.displayFontFamily, Theme.typography.textFontFamily, Theme.typography.nameSize, Theme.typography.bodySize e Theme.typography.buttonSize](data-model.md#theme) e [Theme.spacing, Theme.spacing.pagePadding, Theme.spacing.profileGap, Theme.spacing.linkGap e Theme.spacing.sectionGap](data-model.md#theme). Declare o tipo do tema resolvido, as interfaces nomeadas de props, incluindo a do documento HTML, e `LinkButtonProps` como união discriminada de `ListLinkButtonProps` e `SocialLinkButtonProps`.
- [X] T007 [P] Extraia de `design-system.md` os tokens padrão de cor, tipografia, espaçamento e bordas para `src/styles/tokens.ts`. Inclua os valores usados em canvas, cartão de perfil, variações dos botões e avatar, com famílias de sistema e métricas numéricas. Mantenha o módulo TypeScript puro para consumo pela UI e pelos scripts Node.
- [X] T008 [P] Crie em `src/config.ts` uma configuração pública de exemplo que satisfaça `SiteConfig`, com tema padrão, avatar local, dados de SEO, links principais ordenados incluindo um destacado e um grupo social. Use dados estáticos e imports de tipo.

**Marco** — Dependências, contratos, tokens e amostra disponíveis para implementar a tela.

## Fase 3 — US1 · Conhecer o perfil e abrir um destino (P1, MVP)

**Objetivo** — Exibir o perfil e permitir que um visitante reconheça e abra qualquer destino em telas móveis e no Expo Go.

**Teste independente** — Abra a amostra na web móvel e pelo QR Code nos dois aparelhos. Confira o conteúdo, a ordem e os destinos, inclusive com lista vazia, foto indisponível e textos extensos. A ativação web conserva a aba original e o retorno ao Expo Go conserva a tela.

### Implementação

- [X] T009 [P] [US1] Prepare e inclua o JPEG padrão otimizado em `src/assets/avatar.jpg`. Use o mesmo arquivo no Expo Go e na exportação web.
- [X] T010 [P] [US1] Implemente `src/components/LinkButton.tsx` com as variantes tipadas, `StyleSheet.create`, Ionicons da entrada raiz e área de toque mínima de 44 × 44 px/dp. Consuma [LinkItem.title, LinkItem.url, LinkItem.icon, LinkItem.accessibilityLabel e LinkItem.highlighted](data-model.md#linkitem). Na web, use o `Link` padrão do Expo Router com `href`, `target="_blank"`, `rel="noopener noreferrer"` e `aria-label`. No nativo, use `Pressable` com papel e nome acessíveis e chame `Linking.openURL`, preservando a tela em caso de rejeição. Oculte o glifo decorativo e preserve o foco visível do navegador e o par base do botão destacado em hover enquanto as propostas de `design-system.md` aguardam aprovação.
- [X] T011 [P] [US1] Implemente `src/components/ProfileCard.tsx` com estilos dos tokens e os dados de [Profile.name, Profile.handle, Profile.bio, Profile.avatarUrl, Profile.avatarAlt e Profile.location](data-model.md#profile). Use `src/assets/avatar.jpg` quando indicado pelo contrato e garanta a presença no HTML inicial da foto informativa com seu `alt`. Reserve a área do avatar, mostre iniciais acessíveis pelo contexto do nome em caso de falha e reinicie o estado ao trocar a fonte.
- [X] T012 [P] [US1] Construa `src/components/LinkList.tsx` e `src/components/SocialIcons.tsx` com `LinkButton`, as chaves de [LinkItem.id](data-model.md#linkitem) e a ordem de [SiteConfig.links e SiteConfig.socialLinks](data-model.md#siteconfig). Oculte os grupos vazios e permita ao grupo social disposto em linha quebrar para baixo.
- [X] T013 [P] [US1] Adicione a `src/components/LinkButton.tsx` uma transição de pressão curta com `Animated`. Use o driver nativo onde suportado, consulte e acompanhe a preferência de movimento reduzido via `AccessibilityInfo` no nativo e `matchMedia` na web após a montagem. Mantenha a primeira renderização estática e cancele a animação se a preferência mudar durante a interação.
- [X] T014 [US1] Componha o perfil e os grupos em `src/Index.tsx` a partir de `src/config.ts` e do tema padrão. Mantenha a coluna fluida com máximo de 480 px/dp, texto escalável e quebra de linhas longas. Use área segura e `ScrollView` vertical no nativo e rolagem do documento na web. Faça `src/app/index.tsx` delegar `/` à tela.

### Verificação de aceite

- [X] T015 [US1] Execute `npm start` nos aparelhos Android e iOS e abra a prévia web móvel. Confira abertura e retorno dos destinos, foto local, iniciais em falha remota, grupos vazios, grupo exclusivamente social e lista longa. Varie apenas `src/config.ts` e confira que todos os itens de `src/Index.tsx` ficam alcançáveis em 320 × 480, 390 × 844 e 768 × 1024 px, com nomes e títulos longos e sem rolagem horizontal. Restaure a amostra. (FR-001, FR-002, FR-003, FR-004, FR-010, FR-011, SC-002)
- [X] T016 [US1] Use VoiceOver, TalkBack, teclado web e texto ampliado para conferir `src/components/ProfileCard.tsx` e `src/components/LinkButton.tsx`. Verifique nomes, imagem, ícones ocultos, ordem, foco, contraste AA nos estados visíveis e mudança de preferência de movimento com a tela aberta. Se um ajuste de design for necessário, registre a proposta em `design-system.md` e obtenha aprovação antes de adotá-la. (FR-007)

**Marco** — MVP navegável e acessível com a amostra.

## Fase 4 — US2 · Personalizar o perfil, os links e a aparência (P2)

**Objetivo** — Permitir que o dono edite a página e os metadados em um arquivo, com padrões de tema e diagnósticos antes do export.

**Teste independente** — Edite somente `src/config.ts`, rode `npm run build` e compare a prévia e o HTML com a amostra alterada. Um link malformado ou par de cores abaixo do AA deve interromper a exportação e indicar a correção.

### Implementação

- [X] T017 [P] [US2] Resolva o tema em `src/styles/tokens.ts` conforme [SiteConfig.theme](data-model.md#siteconfig) e os grupos [Theme.colors, Theme.buttons, Theme.typography e Theme.spacing](data-model.md#theme). Mescle por campo, preserve os padrões omitidos, derive as métricas tipográficas dos tamanhos efetivos e exponha os pares e estados usados na UI para o validador Node.
- [X] T018 [P] [US2] Implemente em `src/app/+html.tsx` título, descrição, Open Graph condicional e JSON-LD a partir de [Meta.title, Meta.description e Meta.ogImage](data-model.md#meta) e de [Profile.kind, Profile.name, Profile.handle, Profile.bio e Profile.location](data-model.md#profile). Siga `specs/001-criar-bio-links/contracts/page-build.md` para `ProfilePage`, `Place` e `og:url`. Serialize o JSON-LD com escape seguro para `<` e preserve os nós e atributos do Router conforme o SDK confirmado.
- [X] T019 [P] [US2] Complete `src/config.ts` com instruções junto à amostra para trocar foto e descrição, editar SEO, preencher ícone, título, destino e rótulo, reorganizar os arrays e usar um tema parcial. Demonstre os valores opcionais com exemplos de edição no próprio arquivo.
- [X] T020 [P] [US2] Conecte o tema resolvido de `src/styles/tokens.ts` a `src/Index.tsx`. Propague as alterações por props para perfil e botões e aplique o espaçamento da página, preservando o layout do MVP.
- [X] T021 [P] [US2] Implemente `scripts/validate-config.mjs` para ler a configuração e os tokens puros no Node e verificar os campos, [Profile.avatarUrl](data-model.md#profile), [LinkItem.id, LinkItem.url e LinkItem.accessibilityLabel](data-model.md#linkitem), [Meta.ogImage](data-model.md#meta) e as regras de [Theme.colors, Theme.buttons, Theme.typography e Theme.spacing](data-model.md#theme). Verifique também `BIO_LINKS_SITE_URL` conforme `specs/001-criar-bio-links/contracts/page-build.md`. Em falha de link, indique campo e ID. Em falha de contraste AA, indique estado, cores, razão medida e mínimo aplicável. Retorne código diferente de zero quando houver falhas.
- [X] T022 [P] [US2] Implemente `scripts/validate-html.mjs` para ler `dist/index.html` e verificar unicidade, presença e valores de título, descrição, JSON-LD válido e Open Graph quando configurado. Compare tipo e localidade com `src/config.ts` e reporte qualquer divergência com o contrato.
- [X] T023 [US2] Configure em `package.json` `validate` com `scripts/validate-config.mjs`, `prebuild` com typecheck e validação, `build` com `expo export --platform web` e `postbuild` com `scripts/validate-html.mjs`. Propague a falha de qualquer etapa.

### Verificação de aceite

- [X] T024 [US2] Edite perfil, rótulos, listas, tema completo e parcial e metadados somente em `src/config.ts`. Rode `npm run build` e compare tela e HTML. Repita com URL malformada em cada lista e tema com contraste insuficiente. Confirme que o `prebuild` interrompe a execução antes do export e que os diagnósticos identificam cada problema. Restaure a amostra. (FR-005, FR-006, FR-007, FR-011, SC-004)
- [X] T025 [US2] Inspecione diretamente `dist/index.html` com pessoa e organização, com e sem localidade e com e sem `ogImage`. Compare os valores de `src/config.ts`, valide o parse do JSON-LD, confira foto e `alt` e os atributos das âncoras. Abra o export de raiz em uma prévia com JavaScript desativado e verifique rolagem e abertura dos links. (FR-003, FR-008)

**Marco** — A personalização é verificável no aplicativo e no HTML exportado localmente.

## Fase 5 — US3 · Publicar a página estática (P3)

**Objetivo** — Publicar o export validado com um comando em GitHub Pages e servir todos os recursos na URL final.

**Teste independente** — Após a configuração inicial do Pages, rode `npm run deploy` uma vez com a URL final. Abra a URL anonimamente no Safari iOS e no Chrome Android e verifique a atualização, os recursos e todos os destinos. Repita a verificação no domínio próprio quando configurado.

### Implementação

- [X] T026 [P] [US3] Faça `app.config.ts` derivar `experiments.baseUrl` do caminho de `BIO_LINKS_SITE_URL` nos builds web. Use o prefixo no subcaminho, dispense-o na raiz e preserve URLs externas conforme `specs/001-criar-bio-links/contracts/page-build.md`.
- [X] T027 [P] [US3] Adicione `gh-pages` como dependência de desenvolvimento em `package.json` e `package-lock.json`. Configure `predeploy` para exigir `BIO_LINKS_SITE_URL` válida e rodar `npm run build` com todas as validações. Configure `deploy` como `gh-pages --nojekyll -d dist`.
- [X] T028 [US3] Prepare o remoto do repositório elegível à hospedagem gratuita e configure a branch `gh-pages` com `/(root)` no Pages assim que ela existir. Para domínio próprio dedicado publicado por branch, inclua `public/CNAME` no export e confira a configuração do domínio. Siga `specs/001-criar-bio-links/quickstart.md` para a preparação inicial.

### Verificação de aceite

- [X] T029 [US3] Publique a amostra com `npm run deploy` conforme `specs/001-criar-bio-links/quickstart.md`. Confira o resultado de `dist/index.html` e das referências exportadas na URL pública, incluindo JPEG, fonte Ionicons, CSS e bundles sob o prefixo correto. Verifique o domínio próprio quando configurado.
- [X] T030 [US3] Abra a URL pública diretamente em janela privada no Safari iOS e no Chrome Android. Confira o perfil e a foto, e ative 100% dos links da amostra de `src/config.ts`, verificando a URL de cada destino em nova aba e a permanência da página original. (FR-009, SC-003)
- [X] T031 [US3] Com o Pages já configurado, publique uma atualização de exemplo de `src/config.ts` com uma execução de `npm run deploy`. Aguarde a publicação e confirme na URL pública a atualização, os ativos e, quando aplicável, o domínio preservado. Registre que o procedimento dispensou edições em `dist/index.html` e usou a hospedagem gratuita prevista. (FR-009, SC-005)

**Marco** — Uma execução do deploy disponibiliza a versão validada na URL pública.

## Fase 6 — Desempenho e revisão final

- [X] T032 Meça a prontidão de `src/Index.tsx` na URL publicada em três acessos móveis independentes com cache vazio e 3G simulado, conforme `specs/001-criar-bio-links/quickstart.md`. Registre os três tempos individuais e o carregamento do JPEG, da fonte de ícones e dos bundles. Se qualquer acesso atingir 2 s ou mais, investigue o recurso crítico, ajuste e repita no export publicado. (SC-001)
- [X] T033 Execute `npm run typecheck` e `npm run build` com a configuração final de `src/config.ts`. Revise os contratos de props de `src/types.ts`, a personalização, o contraste, a matriz de dispositivos e a coerência de `dist/index.html` com o perfil público. Registre as evidências e os resultados ainda pendentes conforme `specs/001-criar-bio-links/quickstart.md`.
- [X] T034 Crie `README.md` na raiz. Explique que o Bio Links é uma página personalizável de perfil e links, feita com React Native e Expo, e indique `src/config.ts` para editar perfil, links, tema e SEO. Documente as versões de Node aceitas em `package.json`, a instalação com `npm ci` e a execução com `npm start`. Explique como abrir o QR Code no iPhone e no Android com Expo Go compatível com o SDK 58 e acesso à rede do servidor de desenvolvimento. Inclua o build web com `npm run build` e a saída em `dist/`. Para GitHub Pages, descreva os requisitos de acesso ao repositório, a configuração da branch `gh-pages` em `/(root)` e o comando `BIO_LINKS_SITE_URL=https://usuario.github.io/repositorio/ npm run deploy`, com orientação para publicação na raiz de um domínio próprio. Vincule `specs/001-criar-bio-links/quickstart.md` e confira os comandos do README contra os scripts de `package.json`.

## Dependências e ordem de execução

```text
Preparação → Fundação → US1 (MVP) → US2 → US3 → Desempenho e revisão final
```

- **Preparação** — T001 habilita T002. T003 e T004 podem avançar juntas após T002.
- **Fundação** — T005 e T006 definem os contratos em sequência. T007 e T008 podem avançar juntas após T006.
- **Histórias** — A US1 usa a fundação para entregar a página da amostra. A US2 reutiliza a tela e entrega a edição e o export local. A US3 usa esse build validado e acrescenta a publicação. Cada história tem um aceite próprio.
- **Publicação** — Conclua T026 e T027 antes de T028. Se a branch ainda não existir, crie-a com a primeira execução do deploy e selecione-a no Pages antes de concluir a verificação pública de T029. T030 depende da URL ativa. T031 depende da publicação inicial configurada.
- **Revisão final** — T032 usa a saída pública, e T033 verifica a entrega após eventuais ajustes de desempenho.
- **README** — T034 usa os comandos verificados em T033 e o fluxo de publicação de T028 a T031.

## Exemplos de execução em paralelo

| História | Lotes paralelos e ponto de integração |
|---|---|
| US1 | Faça T009 e T010 em paralelo. Depois, execute T011 no perfil, T012 nos grupos e T013 na interação. Integre a tela em T014 e conclua T015 e T016. |
| US2 | Faça T017 no tema, T018 no documento HTML e T019 na amostra. Uma vez concluídos, execute T020 na tela, T021 na validação de configuração e T022 na verificação de HTML. Integre os scripts em T023 e valide com T024 e T025. |
| US3 | Faça T026 na configuração do Expo e T027 nos scripts npm. Depois prepare o Pages em T028, confirme a publicação em T029 e execute T030 e T031. |

## Estratégia de implementação

1. Entregue o MVP com as fases 1 a 3. Demonstre a página de exemplo, os links e a acessibilidade no navegador e nos dois aparelhos.
2. Acrescente a personalização e o HTML estático com a US2. Demonstre os ajustes de tema, a coerência dos metadados e as falhas de validação.
3. Acrescente o deploy com a US3 e valide a URL final. Encerre a entrega com os três ensaios de desempenho e a revisão de conformidade.
