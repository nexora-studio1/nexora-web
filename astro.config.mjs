import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dirección pública de la web. Cambiarla acá si se conecta un dominio propio.
  site: 'https://nexora-web-six-ecru.vercel.app',
  // Los estilos van dentro de la página, así se dibuja sin esperar otro archivo.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
