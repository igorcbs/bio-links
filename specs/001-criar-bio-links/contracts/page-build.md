# Contrato da página e da publicação

A configuração editável e as props são descritas no [modelo de dados](../data-model.md).

## Página pública `/`

- A rota apresenta nome, `@handle`, bio, foto informativa com texto alternativo e localidade quando configurada. Em falha da foto, mostra iniciais sem interromper a leitura do nome. O perfil aparece com listas vazias.
- Os botões principais mostram ícone e título, na ordem configurada. Links sociais formam um grupo de ícones em linha própria e quebram em linhas adicionais quando necessário. Um grupo vazio fica oculto, e o outro mantém seus itens.
- Web entrega uma âncora por destino com o `href` configurado, `target="_blank"`, `rel="noopener noreferrer"` e `aria-label`. Tab segue a ordem visual, o foco é visível e a âncora pode ser ativada antes de carregar o JavaScript. No Expo Go, o elemento tem papel e nome acessíveis de link e chama `Linking.openURL`. Retornar do destino preserva a página.
- A coluna mantém textos longos legíveis e os alvos têm pelo menos 44 × 44 px ou dp. O conteúdo excedente rola na vertical. O nome acessível de links com título inclui esse texto. Glifos decorativos são ignorados pelos leitores de tela.
- A preferência por movimento reduzido desativa as transições não essenciais no nativo e na web. Foto, conteúdo e links continuam disponíveis durante o carregamento de recursos.

## HTML estático

- `dist/index.html` contém um único `<title>`, uma única meta de descrição e um script `type="application/ld+json"`. O texto corresponde à configuração e pode ser lido diretamente no arquivo gerado. As âncoras também existem no HTML inicial.
- O JSON-LD tem `@context: "https://schema.org"`, `@type: "ProfilePage"` e `mainEntity` com `@type: "Person"` ou `"Organization"`, `name`, `alternateName` com o handle e `description` com a bio. Se houver localidade, `contentLocation` da página contém `{ "@type": "Place", "name": "<localidade>" }`. A localidade é omitida quando ausente.
- Se `meta.ogImage` estiver presente, o head contém `og:title`, `og:description`, `og:type=website`, `og:image` e `og:url`. A URL corresponde à publicação final. Sem `ogImage`, a página ainda contém título, descrição e JSON-LD.
- Quando a URL de publicação termina em `/<repositório>/`, ativos do export usam esse prefixo. Para uma página servida na raiz, ativos do export são servidos na raiz. URLs externas mantêm seus destinos originais.

## Comandos do projeto

| Comando | Contrato |
|---|---|
| `npm start` | Executa `expo start --go` e oferece o QR Code para o Expo Go. |
| `npm run typecheck` | Executa `tsc --noEmit` com `strict: true`. |
| `npm run validate` | Valida os dados, URLs, rótulos e contraste do tema resolvido. Informa campos ou pares com falha e termina com código diferente de zero. |
| `npm run build` | `prebuild` roda o typecheck e a validação. O script exporta web com `expo export --platform web` e `postbuild` confere os metadados em `dist/index.html`. |
| `npm run deploy` | `predeploy` exige uma URL pública válida e roda o build com suas verificações. Publica `dist/` em `gh-pages` com `gh-pages --nojekyll -d dist` após sucesso. Uma falha de validação ou export impede a publicação. |

`BIO_LINKS_SITE_URL` é uma URL HTTPS absoluta da rota publicada, sem consulta, fragmento ou credenciais. Configure a URL em nível de ambiente para o build e o deploy. Ela define o prefixo de publicação e é obrigatória para o deploy e para exportar Open Graph quando `meta.ogImage` estiver configurado. É opcional para exportações de prévia sem Open Graph. A preparação única do Pages, as credenciais Git e o DNS de domínio próprio são condições da hospedagem.
