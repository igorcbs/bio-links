# Validação da página de Bio Links

Os comandos abaixo são o fluxo de aceitação após implementar o plano. Veja o [contrato da página e da publicação](contracts/page-build.md) e o [modelo de dados](data-model.md).

## 1. Preparação e Expo Go

1. Confirme o SDK suportado pelo Expo Go instalado num Android e num iPhone. Abra pelo QR Code o projeto temporário com o SDK candidato. Registre modelo, sistema, versão do Expo Go e resultado da abertura. Use uma versão do Node a partir de 22.18, dentro da faixa suportada pelo SDK.
2. Na raiz do projeto, instale as dependências fixadas e valide os dados de exemplo.

   ```sh
   npm ci
   npm run typecheck
   npm run validate
   npm start
   ```

3. Abra o QR Code nos dois aparelhos em rede acessível ao servidor. Confirme foto, nome, handle, bio, localidade quando configurada, ícones e ordem de ambos os grupos. Toque em cada link e confirme que o destino correto abre e a tela permanece disponível ao voltar.
4. Com VoiceOver no iOS e TalkBack no Android, percorra foto, textos e links. Escute a descrição do avatar e o nome de cada destino. Verifique que nenhum glifo decorativo é anunciado. Aumente o tamanho de texto e ative e desative a redução de movimento, incluindo uma alteração com a tela aberta. Confirme feedback imediato e ausência de transições não essenciais com a redução ativa.

### Registro da preparação (T001)

Em 9 de dezembro de 2026, o projeto temporário usou Node 24.22.0, npm 12.2.2, Expo 58.0.26, React 19.3.0 e React Native 0.88.1, a versão indicada pelo pacote do Expo. O Metro iniciou na rede local, respondeu ao endpoint de status e gerou o QR Code. A tela esperada exibe **Bio Links — teste do Expo SDK 58**.

A exportação local gerou os bundles de teste para Android e iOS. Após escanear o QR Code, o responsável pelo projeto confirmou a tela de teste nos dois aparelhos.

| Aparelho | Modelo | Sistema | Expo Go | SDK candidato | Resultado da abertura |
|---|---|---|---|---|---|
| Android | moto g32 | Android 13 | 58.0.5 (build 466) | 58 | Tela exibida |
| iPhone | iPhone 13 Pro | iOS 27.2.1 | 58.0.8 (build 1017898) | 58 | Tela exibida |

No projeto definitivo, passaram a instalação limpa com `npm ci` e a verificação com `npm run typecheck`. O comando `npm start` iniciou o Metro no modo Expo Go. Em uma cópia de teste, o layout raiz renderizou uma rota provisória em `index.html` na exportação estática.

## 2. Configuração, layout e casos de borda

Use a configuração de exemplo como ponto de partida. Aplique as variações abaixo em `src/config.ts` e restaure o exemplo depois do ensaio.

| Variação | Resultado esperado |
|---|---|
| Alterar perfil, metadados, rótulos, tema e adicionar, excluir e reordenar links | Todos os valores editados aparecem na tela ou no HTML. O tema parcial conserva os valores padrão dos campos omitidos. Compare antes e depois em Android, iOS e web. |
| Omitir `avatarUrl` | O JPEG distribuído aparece e usa o texto alternativo configurado. |
| Preencher `avatarUrl` com URL HTTPS válida de uma imagem indisponível | As iniciais substituem a imagem. O perfil e os links continuam disponíveis. |
| Esvaziar os dois grupos e depois configurar somente os sociais | O perfil permanece. O grupo social aparece somente quando contém itens. |
| Usar nome, handle e título longos, inclusive sem espaços, e uma lista longa | A 320 × 480, 390 × 844 e 768 × 1024 px, o texto quebra linha, não há corte lateral e todos os links são alcançáveis por rolagem vertical. No nativo, repetir em telas baixas e com texto ampliado. |
| Informar URL malformada em um link principal e em um social | `npm run build` falha antes de exportar e indica o campo e o ID de cada item inválido. |
| Configurar cores de botão com baixo contraste | `npm run build` falha e identifica o par, o estado e o limite AA aplicável. Corrija em `src/config.ts` e repita. |

Na web, percorra os links com Tab e Shift+Tab e ative com Enter. Confirme a ordem, o foco visível e desobstruído e a permanência da aba original. Confira contraste de texto de pelo menos 4,5:1, ou 3:1 para texto grande, e contraste de 3:1 para informação visual não textual aplicável. Inclua estados padrão, pressão, hover e foco conforme o alvo. Verifique como a borda de baixo contraste é usada e confirme que o controle continua identificável.

### Registro do aceite do MVP (T015 e T016)

Em 9 de dezembro de 2026, o Chromium confirmou, no HTML exportado, a ordem e o nome acessível dos cinco links, as novas abas e a permanência da aba original. O JPEG local com texto alternativo e as âncoras estavam presentes no HTML inicial. A ativação por teclado passou, com foco visível e ícones ausentes da árvore de acessibilidade.

Os testes web com variações apenas de `src/config.ts` passaram em 320 × 480, 390 × 844 e 768 × 1024 px. A lista longa e os textos sem espaços permaneceram alcançáveis sem rolagem horizontal, inclusive com texto ampliado. A foto indisponível exibiu as iniciais. As listas vazias apareceram como grupos ocultos, e o grupo exclusivamente social quebrou em mais de uma linha. A amostra original foi preservada.

O botão destacado manteve 4,70:1 em repouso e no hover e 4,75:1 sob pressão. O texto do botão padrão mediu 17,90:1. Ao ativar a redução de movimento durante a pressão, a escala voltou ao valor original e o feedback de cor permaneceu visível.

No Expo Go, o responsável pelo projeto confirmou a abertura da amostra, os redirecionamentos e o retorno à página no moto g32 e no iPhone 13 Pro. Também confirmou o funcionamento no ensaio de acessibilidade nos dois aparelhos.

## 3. Exportação e metadados

Gere uma exportação local com `npm run build`. Se a amostra definir `meta.ogImage`, use a URL pública prevista no comando, ajustando o exemplo abaixo.

```sh
BIO_LINKS_SITE_URL=https://usuario.github.io/repositorio/ npm run build
```

1. Abra `dist/index.html` como texto. Compare título, descrição, Open Graph quando configurado e o JSON-LD com `src/config.ts`. Confirme que o script passa em `JSON.parse` e contém o tipo esperado. Repita com pessoa e organização, com e sem localidade, e com e sem imagem de compartilhamento.
2. Confira no HTML inicial a presença da foto, do texto alternativo e dos elementos `a` com `href`, `target`, `rel` e `aria-label`. Com o JavaScript desativado, confirme em uma prévia estática que as âncoras ainda funcionam e a página rola. Use `npx serve dist` para um build na raiz e a URL real para confirmar o subcaminho.
3. Confira o HTML em UTF-8, o viewport e as referências dos scripts, estilos, fotos e fontes. O prefixo do repositório aparece nos recursos da exportação a que se aplica. Links e URLs externos correspondem à configuração.

### Registro da personalização e do HTML estático (T024 e T025)

Em 9 de dezembro de 2026, `npm run build` gerou e validou `dist/index.html` com a amostra original. Numa cópia isolada, as alterações ficaram em `src/config.ts`. O Chromium conferiu perfil, foto, rótulos, ordem dos links e os temas completo e parcial. Os campos omitidos usaram os padrões, e um espaçamento explícito de zero foi aplicado.

A prévia personalizada da Oficina Mosaico também foi confirmada no Expo Go no Android e no iPhone.

O aceite cobriu as oito combinações de pessoa ou organização, localidade presente ou ausente e Open Graph presente ou ausente. O HTML apresentou título, descrição, JSON-LD com o tipo e a localidade esperados, foto com texto alternativo e âncoras com os atributos do contrato. Com JavaScript desativado, foi possível rolar o documento e abrir um destino em outra aba.

URLs inválidas nas duas listas e contraste abaixo de AA interromperam o build no `prebuild`. O mesmo ocorreu com `meta.ogImage` sem URL de publicação, URL de publicação inválida, campos de perfil e tema inválidos, identificador repetido e rótulo incompleto. O `postbuild` rejeitou título duplicado, descrição ausente, JSON-LD inválido, tipo divergente e localidade divergente.

## 4. GitHub Pages e navegadores móveis

1. Em um repositório elegível à hospedagem gratuita, configure o remoto e a publicação por branch. Em GitHub Pages, selecione `gh-pages` e `/(root)` depois que a primeira publicação criar a branch, se necessário.
2. Execute o comando de publicação com a URL final. Se a página estiver num domínio próprio já configurado, use a URL final desse domínio. Para domínio dedicado publicado por branch, deixe o `CNAME` em `public/CNAME` para que acompanhe o export.

   ```sh
   BIO_LINKS_SITE_URL=https://usuario.github.io/repositorio/ npm run deploy
   ```

3. Aguarde a publicação do Pages e abra diretamente a URL pública em janela privada no Safari do iOS e no Chrome do Android. Confirme acesso anônimo, foto, ícones e 100% dos destinos abrindo em uma nova aba. Confira no painel de rede os recursos com sucesso e a ausência de 404 sob o prefixo. Quando houver domínio próprio, repita na URL desse domínio e confirme que um novo deploy preserva sua configuração.
4. Edite um dado visível de teste e execute o deploy uma vez. Após o Pages concluir, confirme na URL pública que o valor foi atualizado com o build e os mesmos assets funcionais.

### Registro da publicação (T026 a T031)

O [repositório igorcbs/bio-links](https://github.com/igorcbs/bio-links) é público e usa a publicação por branch do GitHub Pages, com fonte `gh-pages` e pasta `/(root)`. O endereço é [igorcbs.github.io/bio-links](https://igorcbs.github.io/bio-links/).

O primeiro deploy serviu o mesmo HTML validado no build. O JPEG, a fonte Ionicons e os bundles responderam com HTTP 200 sob `/bio-links/`. Os cinco destinos e o CSS embutido foram conferidos no HTML público.

O responsável pelo projeto confirmou o perfil e a foto na página pública. No Safari privado do iPhone e no Chrome anônimo do Android, os cinco destinos abriram em outras abas e a aba original permaneceu disponível.

A atualização da bio acrescentou “e guias práticos” em `src/config.ts`. Uma execução de `npm run deploy` gerou e publicou a versão atualizada no GitHub Pages gratuito. A URL pública serviu o novo HTML e seus recursos sob o mesmo prefixo. O HTML foi gerado pelo build. [Publicação da atualização](https://github.com/igorcbs/bio-links/commit/4537270b7e43179b5abff4a9139699b7a5cf876f)

Em um remoto Git local de teste, foram conferidas a exportação na raiz e em subcaminho, a presença de `.nojekyll` e a preservação de `CNAME` em nova publicação de teste. O Chromium carregou o perfil, o JPEG, a fonte e os bundles nos dois caminhos, e abriu os cinco destinos em novas abas. O `predeploy` interrompeu a execução antes do build quando a URL estava ausente ou inválida.

## 5. Desempenho publicado

No Chrome DevTools, use emulação móvel de 390 × 844, cache vazio, cache desabilitado e um perfil de rede de 1.600 kb/s de download, 750 kb/s de upload e 150 ms de latência. Registre navegador, data, URL e conteúdo de exemplo usado.

Grave três navegações independentes no painel Performance com capturas de tela. Em cada uma, encontre o primeiro instante em que foto, perfil e ícones da área visível estão renderizados, e verifique que a lista completa já está presente e utilizável. A partir do HTML estático e da conferência de interação, identifique a hora em que as âncoras passaram a estar disponíveis. Registre o maior desses tempos a partir do início da navegação. Cada tentativa precisa ficar abaixo de 2.000 ms. Registre também as transferências do JPEG, da fonte e dos bundles para diagnosticar qualquer falha.

[Simulação de rede](https://developer.chrome.com/docs/devtools/settings/throttling) · [Painel Performance do Chrome](https://developer.chrome.com/docs/devtools/performance/overview/)

### Registro de desempenho (T032)

Em 10 de dezembro de 2026, o ensaio usou o Chromium 159.0.8154.6, emulação móvel de 390 × 844, DPR 3 e o mesmo perfil público da Marina Costa nas rodadas. Cada navegação começou em uma instância nova, com cache desativado e rede de 1.600 kb/s de download, 750 kb/s de upload e 150 ms de latência. O Chrome DevTools Protocol registrou capturas da linha do tempo e os tempos de transferência do navegador. A prontidão foi registrada no quadro seguinte ao momento em que perfil, foto, glifos visíveis e cinco âncoras estavam disponíveis. [Página medida](https://igorcbs.github.io/bio-links/)

| Versão | Acesso 1 | Acesso 2 | Acesso 3 |
|---|---:|---:|---:|
| TTF carregado após o JavaScript | 3.732,2 ms | 3.532,8 ms | 3.567,0 ms |
| WOFF2 completo com preload | 2.163,9 ms | 2.159,6 ms | 2.165,4 ms |
| WOFF2 compacto com preload | 568,2 ms | 574,6 ms | 575,5 ms |

Na versão inicial, o JPEG transferiu 7.361 B e terminou entre 533 e 636 ms. O último bundle, com 303.343 B transferidos, terminou entre 2.114 e 2.255 ms. O TTF transferiu 212.573 B e só começou entre 2.277 e 2.426 ms. Com o preload, a fonte WOFF2 completa começou entre 244 e 249 ms e transferiu 156.464 B. Os glifos passaram a existir no HTML estático. O segundo ajuste reduziu a fonte entregue para os cinco ícones da amostra. O WOFF2 completo atende aos outros ícones permitidos na configuração, e o Expo Go usa o Ionicons nativo.

Na publicação final, a fonte compacta começou entre 236,0 e 243,3 ms. Os cinco links e o perfil estavam disponíveis para renderização entre 351,5 e 358,8 ms. A foto foi o último recurso necessário para a prontidão. O bundle principal terminou depois, pois as âncoras e os ícones já faziam parte do HTML inicial. [Versão do Pages medida](https://github.com/igorcbs/bio-links/commit/1f1b5e7b416e62f86303523f8e58792ebfedadab)

| Recurso | Bytes transferidos | Fim no acesso 1 | Fim no acesso 2 | Fim no acesso 3 |
|---|---:|---:|---:|---:|
| JPEG | 7.361 | 547,5 ms | 554,9 ms | 549,0 ms |
| WOFF2 compacto | 2.004 | 412,7 ms | 435,2 ms | 442,7 ms |
| Bundle `_layout` | 545 | 419,8 ms | 419,1 ms | 420,5 ms |
| Bundle `__expo-metro-runtime` | 1.867 | 457,6 ms | 464,6 ms | 458,9 ms |
| Bundle `__common` | 5.246 | 532,6 ms | 540,3 ms | 541,3 ms |
| Bundle `index` | 13.251 | 615,5 ms | 622,8 ms | 614,9 ms |
| Bundle `entry` | 303.343 | 2.077,9 ms | 2.085,2 ms | 2.086,6 ms |

### Revisão final (T033)

`npm run typecheck` e `npm run build` passaram com a configuração final. As props do ícone são tipadas em `src/types.ts`. Numa cópia isolada, a exportação na raiz aceitou tema parcial, perfil de organização com Open Graph e uma lista com glifos das duas fontes WOFF2.

O HTML público coincidiu com `dist/index.html`. A revisão conferiu título, descrição, JSON-LD do perfil, localidade, JPEG com texto alternativo, cinco âncoras na ordem da configuração e glifos decorativos ocultos da leitura assistiva. O botão destacado manteve contraste de 4,70:1 em repouso e no hover e 4,75:1 sob pressão. O botão padrão manteve 17,90:1.

Na versão publicada, o Chromium confirmou o layout sem rolagem horizontal, a foto, a fonte, os destinos e os alvos de pelo menos 44 × 44 px em 320 × 480, 390 × 844 e 768 × 1024. Com JavaScript desativado, Tab e Enter ativaram os cinco links em novas abas e preservaram a aba original. O ensaio simulou apenas as respostas dos destinos externos. As exportações Android e iOS mantiveram o JPEG e a fonte Ionicons nativa. A matriz física reúne os aceites das fases anteriores no moto g32 e no iPhone 13 Pro com Expo Go e nos navegadores móveis.
