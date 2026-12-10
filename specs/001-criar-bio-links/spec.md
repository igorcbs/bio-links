# Feature Specification: Página de Bio Links

**Feature Branch** — dispensada pelo fluxo atual, que usa o diretório da feature  
**Created** — 2026-12-08  
**Status** — Draft  
**Input** — Página estática e personalizável para criadores de conteúdo e desenvolvedores reunirem seus links em uma única URL que possam divulgar no Instagram, TikTok e YouTube.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Conhecer o perfil e abrir um destino (P1)

Como visitante, quero reconhecer o dono da página e encontrar rapidamente o botão do destino que me interessa, inclusive quando acesso a página pelo celular.

**Por que esta prioridade** — Reconhecer a pessoa e chegar ao destino são as duas ações centrais de uma visita pelo link da bio.

**Teste independente** — Abrir uma versão com perfil e links de exemplo em um navegador móvel, identificar o perfil e usar os botões da lista.

1. **Dado** um perfil publicado, **quando** o visitante abrir sua URL, **então** verá a foto, o nome, o @handle e a bio curta no topo. Cada link aparece na ordem configurada como um botão com ícone e título, sem exigir que a pessoa leia a URL.
2. **Dado** um botão publicado, **quando** o visitante o ativar no navegador, **então** o destino configurado abrirá em uma nova aba e a página da bio permanecerá na aba original.
3. **Dada** uma tela móvel com 320 px de largura ou pouca altura, **quando** o visitante percorrer a página, **então** o perfil e todos os botões estarão legíveis e alcançáveis por rolagem vertical, sem corte de conteúdo ou rolagem horizontal.
4. **Dado** um visitante que usa leitor de tela, **quando** ele percorrer o perfil e os botões, **então** ouvirá uma descrição da foto informativa e um nome que identifica o propósito de cada link. Ícones decorativos ficarão ocultos da leitura. Textos e elementos interativos atenderão ao contraste aplicável de nível AA.
5. **Dada** a página aberta no Expo Go em um dispositivo compatível, **quando** o visitante ativar um link, **então** o dispositivo abrirá o destino e a página da bio continuará disponível ao voltar ao aplicativo.

### User Story 2 — Personalizar o perfil, os links e a aparência (P2)

Como dono da página, quero editar um único arquivo de configuração para ajustar meu perfil, os links e a aparência. Assim posso refletir minha identidade visual e manter meus destinos atualizados sem editar componentes.

**Por que esta prioridade** — A edição centralizada permite que cada dono use a mesma página com sua própria identidade.

**Teste independente** — Editar apenas a configuração de exemplo, gerar uma prévia e comparar a página e os dados de busca com os valores editados.

1. **Dado** o arquivo de configuração de exemplo, **quando** o dono alterar foto, nome, @handle e bio, e adicionar, editar, remover ou reordenar links, **então** a prévia mostrará o perfil atualizado e os ícones, títulos e destinos na nova ordem.
2. **Dado** um tema com valores que atendem ao contraste exigido, **quando** o dono mudar a cor primária, o fundo, o estilo dos botões, a tipografia ou o espaçamento no mesmo arquivo, **então** a prévia refletirá essas escolhas sem alterações nos componentes.
3. **Dados** um perfil com localidade configurada, textos alternativos, rótulos acessíveis e dados para mecanismos de busca, **quando** o dono gerar a página, **então** a localidade aparecerá no perfil e os textos acessíveis corresponderão à configuração. A página estática terá título, descrição e dados estruturados coerentes com o perfil, incluindo a localidade quando o tipo de perfil admitir esse dado.

### User Story 3 — Publicar a página estática (P3)

Como dono da página, quero executar o build para publicar a página gratuitamente no GitHub Pages e divulgar uma URL que eu controlo.

**Por que esta prioridade** — A publicação transforma a configuração local em uma página pública que o dono pode manter e compartilhar.

**Teste independente** — Em um repositório com a publicação configurada, executar o build e abrir a URL pública em uma janela anônima de um navegador móvel.

1. **Dada** a configuração inicial de publicação concluída no repositório, **quando** o dono executar o build, **então** a versão estática ficará disponível na URL pública do GitHub Pages sem ajustes manuais nos arquivos gerados.
2. **Dada** a página publicada no caminho do repositório, **quando** o visitante abrir diretamente a URL pública, **então** verá o perfil, a foto e os ícones e poderá usar os links como na prévia, sem precisar entrar em uma conta.
3. **Dado** um domínio próprio já configurado para a publicação, **quando** o visitante acessar a página por esse domínio, **então** verá o mesmo perfil e poderá usar todos os botões.

### Edge Cases

- Se a foto do perfil estiver indisponível, a área da foto exibirá uma representação com as iniciais do nome. O nome, o @handle, a bio e os botões continuarão acessíveis.
- Se a lista estiver vazia, a página exibirá o perfil sem botões. Se for longa, o visitante poderá alcançar o último botão por rolagem vertical.
- Se um título ou @handle longo ultrapassar a largura disponível, o texto quebrará linha e permanecerá legível, inclusive em 320 px.
- Se o tema personalizado não atender ao contraste exigido, a validação apontará as combinações de cores a corrigir antes da publicação.
- Se um destino tiver URL malformada, a geração da página identificará o link a corrigir antes da publicação.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** — A página pública DEVE exibir foto, nome, @handle e bio curta de um perfil e incluir a localidade quando configurada.
- **FR-002** — A página DEVE renderizar cada link na ordem da configuração como um botão identificado por ícone e título, com o destino associado.
- **FR-003** — Na web, todos os botões de link DEVEM abrir o destino configurado em uma nova aba e manter a página da bio na aba original.
- **FR-004** — A página DEVE manter o perfil legível e todos os botões utilizáveis em larguras a partir de 320 px, com rolagem vertical quando a altura disponível for insuficiente e sem rolagem horizontal.
- **FR-005** — O dono DEVE poder editar em um único arquivo o conteúdo do perfil, a foto, sua descrição, os dados para mecanismos de busca e a lista de links. Os campos DEVEM indicar como editar ícone, título, destino, rótulo acessível e ordem de exibição.
- **FR-006** — O dono DEVE poder ajustar no mesmo arquivo a aparência do perfil e dos botões, incluindo cor primária, fundo, cores dos botões, tipografia e espaçamento. A página DEVE usar o tema de referência para os valores que o dono mantiver no padrão.
- **FR-007** — Cada link DEVE ter um nome acessível que indique seu propósito. Imagens informativas DEVEM ter descrição alternativa e imagens decorativas DEVEM ficar fora da leitura assistiva. Textos e elementos interativos DEVEM cumprir os critérios aplicáveis de contraste WCAG AA.
- **FR-008** — A página estática DEVE disponibilizar título, descrição e dados estruturados coerentes com o perfil publicado, com o tipo adequado à pessoa ou organização e a localidade quando informada e aceita pelo tipo.
- **FR-009** — Após a configuração inicial de publicação, executar o build DEVE publicar no GitHub Pages uma página estática pública, com todos os recursos funcionando na URL do repositório ou em domínio próprio configurado pelo dono.
- **FR-010** — No aplicativo móvel, a página DEVE abrir os destinos configurados e continuar disponível quando o visitante retornar.
- **FR-011** — A página DEVE preservar o conteúdo do perfil e os links quando a foto falhar, usar as iniciais como alternativa visual e manter o perfil acessível quando a lista estiver vazia. O build DEVE apontar o link cuja URL estiver malformada antes de publicar.

### Restrições de entrega

- A personalização DEVE ocorrer exclusivamente em `src/config.ts`, sem editar componentes React Native. A referência visual DEVE ser `design-system.md`, conforme a constituição.
- O projeto DEVE compilar sem erros TypeScript, com `compilerOptions.strict` definido como `true`.
- A página DEVE funcionar no Expo Go em Android e iOS compatíveis com o SDK adotado e em navegadores móveis. Na web, título, descrição e dados estruturados em JSON-LD DEVEM constar no HTML estático.
- A revisão DEVE aplicar os demais princípios da [constituição do projeto](../../.specify/memory/constitution.md), incluindo componentes funcionais, contratos de props e escopo de dependências.

### Key Entities *(include if feature involves data)*

- **Perfil** — Um dono por página, com nome, @handle, foto, descrição alternativa, bio curta e localidade opcional.
- **Link** — Um destino do perfil, com título, ícone, URL, rótulo acessível e posição na lista.
- **Tema** — Preferências de aparência da página, incluindo cores, estilo dos botões, tipografia e espaçamento.
- **Dados para mecanismos de busca** — Título, descrição e informações estruturadas que descrevem o perfil e sua localidade quando aplicável.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** — Em três acessos independentes à página publicada com perfil, foto e lista de exemplo, cache vazio, navegador móvel e conexão 3G simulada, o tempo entre iniciar a navegação e ter o perfil e a lista de botões prontos para uso fica abaixo de 2 segundos em cada acesso.
- **SC-002** — Nas áreas visíveis de 320 × 480, 390 × 844 e 768 × 1024 px, todos os elementos do perfil e 100% dos botões configurados ficam legíveis e alcançáveis sem rolagem horizontal.
- **SC-003** — No Safari no iOS e no Chrome no Android, 100% dos botões abrem o destino configurado em uma nova aba e preservam a página original.
- **SC-004** — Em uma rodada de edição de exemplo, o dono consegue alterar todos os campos previstos de perfil, links e aparência editando um único arquivo. A página exibe todos os valores alterados após gerar a nova versão.
- **SC-005** — Em um repositório com a publicação já configurada, uma execução do build disponibiliza a versão atualizada na URL pública sem custo de hospedagem e sem edições posteriores nos arquivos gerados.

## Assumptions

- Cada publicação tem um dono, uma página pública e uma lista de links. Os visitantes acessam a página por uma URL compartilhável. O dono faz a edição no arquivo de configuração e publica uma nova versão.
- O dono tem acesso a um repositório elegível à hospedagem gratuita no GitHub Pages e conclui a configuração inicial de publicação. Um domínio próprio é opcional.
- Para tornar a meta de desempenho reproduzível, o ensaio usa uma página com foto e links representativos, uma largura móvel e 3G simulado a 1,6 Mb/s de download, 750 kb/s de upload e 150 ms de latência de ida e volta.
- A referência visual obrigatória é `design-system.md`. O arquivo ainda precisa ser disponibilizado para orientar a implementação e validar a aderência visual.

