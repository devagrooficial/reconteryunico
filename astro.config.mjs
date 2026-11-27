import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Troque pelo domínio final antes de divulgar (ex.: https://recontery.com.br)
export default defineConfig({
  site: 'https://recontery.com.br',
  integrations: [sitemap({ filter: (page) => !page.includes('/obrigado') })],
  vite: { plugins: [tailwindcss()] },
});
