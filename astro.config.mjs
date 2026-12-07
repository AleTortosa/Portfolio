// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Cambiar por el dominio definitivo al desplegar en Netlify
  site: 'https://alejandrotortosa.netlify.app',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      // Todas las URLs llevan idioma: /es/... y /en/...
      prefixDefaultLocale: true,
      // La raíz "/" la gestiona src/pages/index.astro (detección de idioma)
      redirectToDefaultLocale: false,
    },
  },
});
