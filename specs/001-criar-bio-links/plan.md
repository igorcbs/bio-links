# Plano de implementação da página de Bio Links

**Feature** — `001-criar-bio-links`  
**Data** — 2026-12-09  
**Referências obrigatórias** — [Especificação](spec.md) · [Constituição v1.0.0](../../.specify/memory/constitution.md) · [Design system](../../design-system.md)

## Resumo

Implementar uma página pública com um perfil, uma lista ordenada de links e um grupo social opcional. Expo Router serve a rota única `/` no Expo Go e exporta a mesma página como HTML estático para GitHub Pages. O dono personaliza conteúdo, aparência e SEO em `src/config.ts`. A tela abre âncoras em uma nova aba na web e usa `Linking.openURL` em Android e iOS.

## Contexto técnico

| Item | Decisão |
|---|---|
| Linguagem | TypeScript com `strict: true` e componentes React funcionais. Node 22.18+ para scripts, dentro da faixa suportada pelo SDK confirmado. |
| Dependências | Expo SDK 58 como candidato inicial, a confirmar nos dois aparelhos antes de fixar. React Native, React e Expo Router alinhados via Expo. React Native Web e React DOM para web. `@react-native-vector-icons/ionicons` com `expo-font`. `gh-pages` como dependência de desenvolvimento para publicação. |
| Plataformas | Expo Go em Android e iOS físicos compatíveis, Safari no iOS e Chrome no Android. |
| Configuração e estado | `src/config.ts` com dados tipados. Tema resolvido a partir dos tokens. Estado local para falha da imagem, preferência de movimento e interação. Sem backend, persistência, Redux, Zustand ou Context API para estado da aplicação. |
| Aparência | `StyleSheet.create` com tokens TypeScript de cores, tipografia, espaçamento e bordas. Coluna de largura fluida com máximo de 480 px/dp, rolagem vertical e alvos de pelo menos 44 × 44 px/dp. |
| Validação | TypeScript estrito, pré-validação de URLs e contraste, inspeção de `dist/index.html`, testes em aparelhos e URLs finais conforme o [quickstart](quickstart.md). |
| Desempenho | Foto, perfil e lista de links prontos em menos de 2 s em cada um de três acessos independentes à publicação, com cache vazio e 3G simulado conforme SC-001. |
| Escopo | Uma publicação, um perfil, uma rota, um tema por build e listas de tamanho variável. |

## Verificação da constituição

| Princípio | Portão antes da pesquisa | Revisão após o design |
|---|---|---|
| I. Tipagem estrita e componentes funcionais | Compatível com a stack e a estrutura solicitadas. | `strict: true`, `tsc --noEmit`, interfaces em `src/types.ts` e união discriminada de props do botão. `IoniconName` deriva da prop da biblioteca. |
| II. Personalização e responsabilidades | Compatível com a configuração única por arquivo. | Dados públicos e overrides em `src/config.ts`. A tela passa props e o build valida dados fora da UI. A URL de hospedagem é configuração de infraestrutura. |
| III. Design mobile-first e acessibilidade | Compatível, com verificação de contraste dos estados antes de selecionar variantes. | Layout, árvore acessível e movimento definidos. Hover e anel de foco do tema de referência tiveram combinações abaixo de AA. As propostas estão [registradas para aprovação](../../design-system.md#propostas-de-acessibilidade-para-bio-links). O estado intermediário usa o par de cores base e mantém o foco padrão do navegador, que precisa passar na verificação de foco visível. |
| IV. SEO local e estruturado | Compatível com a exportação estática. | Título, descrição e JSON-LD saem de `+html.tsx`. O tipo deriva de `profile.kind`, e a localidade pública opcional é representada como `Place`. Open Graph é incluído quando configurado. |
| V. Compatibilidade e publicação estática | Compatível com Expo Go e Pages. | Há um teste inicial no SDK efetivamente instalado, um pipeline estático e validação da publicação no subcaminho e em domínio próprio quando configurado. |
| Escopo e dependências | Compatível com as dependências indispensáveis. | Uma família de ícones, dependências necessárias de Expo/React e ferramentas de build. O validador roda em Node sem um executor TypeScript adicional. |

**Resultado** — O desenho atende aos portões constitucionais. Antes da entrega, verificar a combinação de SDK em aparelhos físicos, o foco e o contraste renderizados, o HTML estático e a publicação. As propostas de design exigem aprovação antes da adoção. O `design-system.md` está disponível no workspace e orientou os tokens e a análise de contraste.

## Estrutura do projeto

### Documentação desta feature

```text
specs/001-criar-bio-links/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── contracts/
│   └── page-build.md
└── quickstart.md
```

### Código e ferramentas previstos

```text
app.config.ts
package.json
package-lock.json
tsconfig.json
scripts/
├── validate-config.mjs
└── validate-html.mjs
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   └── +html.tsx
├── config.ts
├── types.ts
├── Index.tsx
├── assets/
│   └── avatar.jpg
├── components/
│   ├── ProfileCard.tsx
│   ├── LinkButton.tsx
│   ├── LinkList.tsx
│   └── SocialIcons.tsx
└── styles/
    └── tokens.ts
```

**Decisão de estrutura** — Um projeto Expo. `_layout.tsx` monta a navegação mínima com `Slot`. A rota delega a `Index.tsx`, que resolve o tema e compõe a página. A configuração e os tokens de base usam dados TypeScript puros para que a UI e a validação compartilhem os mesmos valores. `+html.tsx` concentra os metadados durante o export. `public/CNAME` pode integrar a estrutura se a publicação por branch tiver domínio próprio dedicado.

## Fase 0 — Pesquisa

A [pesquisa](research.md) definiu o critério para fixar o SDK, a entrada Ionicons compatível com Expo Go, a renderização dos links e dos metadados, e a configuração de publicação. Registrou também as métricas de contraste e o risco da fonte de ícones no desempenho. A confirmação do SDK em aparelhos e as medições ficam no fluxo de implementação e aceitação.

## Fase 1 — Design e contratos

### Base e perfil com links (P1)

1. Confirmar o SDK comum, instalar as dependências compatíveis e fixá-las no lockfile. Configurar `main: "expo-router/entry"`, `npm start` como `expo start --go` e o TypeScript estrito. Definir os contratos e montar a configuração de exemplo.
2. Usar `ProfileCard` com imagem remota ou o JPEG padrão e fallback de iniciais em falha. Preservar os textos e a posição do avatar. Usar `LinkList` e `SocialIcons` na ordem dos arrays. Reutilizar `LinkButton` para os dois grupos.
3. Na web, usar o `Link` padrão do Expo Router e conferir os atributos na âncora estática. No nativo, usar `Pressable` acessível e `Linking.openURL`. Usar rolagem do documento na web e área segura com `ScrollView` no nativo. Reservar largura de ícone sem restringir a quebra de texto. Permitir que o grupo social se distribua em mais de uma linha em telas estreitas.

### Personalização e acessibilidade (P2)

1. Mapear os tokens do design system para o tema por campo. Adotar o fallback tipográfico do sistema, o canvas e as superfícies de referência, com a variante primária para links destacados. Manter os textos escaláveis e aplicar `StyleSheet.create` nos componentes.
2. Rotular âncoras, elementos de link e foto informativa. Ocultar ícones decorativos da árvore de acessibilidade. Usar `Animated` para feedback visual curto de pressão, com o driver nativo onde suportado e respeito à preferência do sistema durante toda a sessão.
3. Validar os dados e o contraste do tema resolvido antes da exportação. Em caso de URL malformada, indicar o caminho do campo e o ID do link. Em falha de contraste, indicar o estado, as cores e o limite a atingir. Verificar os três tamanhos de referência e os dois leitores de tela no [quickstart](quickstart.md).

### Exportação e publicação (P3)

1. Exportar a rota com `expo.web.output = "static"` e `expo export --platform web`. Gerar título, descrição, JSON-LD e Open Graph condicional em `+html.tsx` conforme o [contrato do HTML](contracts/page-build.md#html-estático). Preservar os recursos injetados pelo Router conforme a API do SDK escolhido.
2. Usar `BIO_LINKS_SITE_URL` para obter a URL canônica e definir `experiments.baseUrl` para o subcaminho de publicação. Validar `dist/index.html` após o export. Um build de prévia pode omitir a URL quando Open Graph estiver desativado. Use a configuração dinâmica do Expo para aplicar o prefixo à saída web.
3. Executar `npm run deploy` para a rodada única de produção de FR-009 e SC-005. O `predeploy` valida o ambiente e chama `npm run build`, que inclui as verificações pré e pós-export. O comando de deploy então envia `dist/` para `gh-pages` com `--nojekyll`. Confirmar acesso anônimo, destinos, foto, fonte de ícones e bundles na URL final. Registrar as três medições de SC-001.

## Rastreabilidade de aceitação

| Cobertura | Evidência prevista |
|---|---|
| FR-001 a FR-004, FR-007, FR-010 e FR-011 | Perfil e listas em dispositivos, links reais no HTML, retorno ao Expo Go, lista vazia, fallback, URL inválida, testes de rolagem, leitores de tela e teclado. |
| FR-005 e FR-006, SC-004 | Edição de exemplo somente em `src/config.ts`, comparação das telas e validação do tema completo e parcial. |
| FR-008 | Revisão do HTML exportado para pessoa e organização, localidade presente e ausente, e Open Graph presente e ausente. |
| FR-009 e SC-005 | Uma execução do deploy depois da preparação do GitHub Pages, conferida na URL publicada. |
| SC-001, SC-002 e SC-003 | Três tempos abaixo de 2 s, três tamanhos de viewport sem rolagem horizontal e teste de todos os links nos dois navegadores móveis. |

O [modelo de dados](data-model.md), o [contrato da página e da publicação](contracts/page-build.md) e o [quickstart](quickstart.md) detalham as entradas, saídas e provas de aceitação. O plano encerra a fase de design. O detalhamento das tarefas vem na fase seguinte.
