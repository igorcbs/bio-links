# Bio Links

Página personalizável de perfil e links, feita com React Native e Expo. A mesma configuração alimenta a prévia no Expo Go e a versão estática para a web. [Veja a página publicada](https://igorcbs.github.io/bio-links/).

## Personalização

Edite [`src/config.ts`](src/config.ts) para alterar o perfil, a foto e seu texto alternativo, os links principais e sociais, o tema e os metadados de SEO. A ordem dos itens no arquivo define a ordem dos links na página. Para usar o tema padrão, mantenha `theme: {}`.

## Desenvolvimento com Expo Go

Use Node.js **22.18 ou superior na série 22**, **24.3 ou superior na série 24**, **26.x** ou **27.0 ou superior**. As faixas exatas estão em [`package.json`](package.json).

Na raiz do projeto, instale as dependências e inicie a prévia.

```sh
npm ci
npm start
```

Instale o [Expo Go compatível com o SDK 58](https://expo.dev/go) e conecte o celular à mesma rede do computador, ou a uma rede que consiga acessar o servidor de desenvolvimento. Escaneie o QR Code exibido no terminal com a câmera do iPhone ou com o leitor de QR Code do Expo Go no Android.

## Build web

```sh
npm run build
```

O build gera o HTML e os recursos estáticos em `dist/`. Ele valida o TypeScript, a configuração e o contraste antes da exportação e confere os metadados do HTML gerado. Se você definir `meta.ogImage`, informe a URL pública em `BIO_LINKS_SITE_URL` também ao rodar o build.

## Publicação no GitHub Pages

Configure `origin` para apontar para o repositório do GitHub e autentique-se no Git com uma conta que possa enviar commits. Para configurar o Pages, você precisa de acesso de administrador ou mantenedor. Para usar o GitHub Pages no plano gratuito, use um repositório público. [Configuração da origem de publicação](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

1. Execute o deploy com a URL final do site. Substitua `usuario` e `repositorio` pelos dados do seu repositório.

   ```sh
   BIO_LINKS_SITE_URL=https://usuario.github.io/repositorio/ npm run deploy
   ```

2. No GitHub, abra **Settings → Pages**. Em **Source**, selecione **Deploy from a branch**. Escolha a branch `gh-pages` e a pasta `/(root)`, depois salve. A primeira execução do deploy cria a branch, se necessário.
3. Para publicar atualizações, execute o mesmo comando após editar a configuração. O deploy executa o build com as validações e envia o conteúdo de `dist/` para `gh-pages`.

### Domínio próprio

Configure o domínio em **Settings → Pages** e os registros DNS no seu provedor. Crie `public/CNAME` com apenas o nome do domínio, por exemplo `links.exemplo.com`, para que o arquivo acompanhe cada publicação. Use a URL HTTPS na raiz do domínio para que os recursos sejam gerados sem o prefixo do repositório. [Configuração de domínio próprio no GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

```sh
BIO_LINKS_SITE_URL=https://links.exemplo.com/ npm run deploy
```

## Documentação do projeto

- [Guia de validação](specs/001-criar-bio-links/quickstart.md)
- [Especificação e demais documentos](specs/001-criar-bio-links/)
