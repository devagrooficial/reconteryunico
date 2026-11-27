import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Domínio oficial. Na Vercel, recontery.com.br redireciona (308) para o www.
export default defineConfig({
  site: 'https://www.recontery.com.br',
  integrations: [sitemap({ filter: (page) => !page.includes('/obrigado') })],
  vite: { plugins: [tailwindcss()] },
});
