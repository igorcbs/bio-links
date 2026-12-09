import type { SiteConfig } from './types';

// Edite o perfil, os links, o tema e os metadados neste arquivo.
export const siteConfig: SiteConfig = {
  profile: {
    kind: 'person',
    name: 'Marina Costa',
    handle: '@marinacosta',
    bio: 'Compartilho recursos e guias práticos sobre desenvolvimento mobile, web e acessibilidade.',
    // Para trocar a foto, informe uma URL HTTPS e descreva a nova imagem em avatarAlt.
    // avatarUrl: 'https://exemplo.com/retrato.jpg',
    // Com avatarUrl omitido, a página usa o retrato local padrão.
    avatarAlt: 'Retrato ilustrativo de Marina Costa',
    // Remova location para ocultar a localidade. Use kind: 'organization' para uma entidade.
    location: 'Recife, PE',
  },
  // A ordem dos itens é a ordem da página. Use um id único entre as duas listas.
  // Em cada link, escolha um nome do Ionicons, um destino HTTP(S) e um rótulo com o título visível.
  links: [
    {
      id: 'guia-expo-router',
      title: 'Guia do Expo Router',
      url: 'https://docs.expo.dev/router/installation/',
      icon: 'compass-outline',
      accessibilityLabel: 'Abrir o Guia do Expo Router',
      highlighted: true, // Opcional. Ativa a aparência destacada.
    },
    {
      id: 'acessibilidade-react-native',
      title: 'Acessibilidade no React Native',
      url: 'https://reactnative.dev/docs/accessibility',
      icon: 'accessibility-outline',
      accessibilityLabel: 'Ler sobre Acessibilidade no React Native',
    },
    {
      id: 'exportacao-web',
      title: 'Renderização estática para web',
      url: 'https://docs.expo.dev/router/web/static-rendering/',
      icon: 'globe-outline',
      accessibilityLabel: 'Ler sobre Renderização estática para web',
    },
  ],
  // Para ocultar o grupo social, omita socialLinks ou use uma lista vazia.
  socialLinks: [
    {
      id: 'expo-github',
      title: 'Expo no GitHub',
      url: 'https://github.com/expo',
      icon: 'logo-github',
      accessibilityLabel: 'Abrir a organização do Expo no GitHub',
    },
    {
      id: 'expo-youtube',
      title: 'Tutorial do Expo no YouTube',
      url: 'https://www.youtube.com/watch?v=m1-bc53EGh8',
      icon: 'logo-youtube',
      accessibilityLabel: 'Assistir ao tutorial do Expo no YouTube',
    },
  ],
  // Um tema parcial mantém os padrões dos campos omitidos.
  // Exemplo: theme: { colors: { primary: '#505dbb' }, spacing: { pagePadding: 24 } },
  theme: {},
  meta: {
    // Use um título e uma descrição que correspondam ao perfil publicado.
    title: 'Marina Costa | Bio Links',
    description: 'Links de Marina Costa sobre desenvolvimento mobile, web e acessibilidade.',
    // Para Open Graph, use uma imagem pública HTTPS e informe BIO_LINKS_SITE_URL no build.
    // ogImage: 'https://exemplo.com/compartilhamento.jpg',
  },
};
