# Recontery — site institucional

Site estático em **Astro 5 + Tailwind CSS 4**. Sem banco de dados e sem backend: o formulário de simulação abre o WhatsApp com uma mensagem pronta.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp, telefone, e-mail, CNPJ, endereço, DPO, redes sociais | `src/config/site.ts` |
| Números da faixa de confiança, bancos parceiros, depoimentos | `src/config/site.ts` |
| Textos e FAQ de cada serviço | `src/data/services.ts` |
| Textos da home | `src/pages/index.astro` |
| Cores e fontes | `src/styles/global.css` |
| Logo | `public/brand/` (arquivos), `src/components/Logo.astro` e ícones `public/favicon.png` / `apple-touch-icon.png` |
| Domínio final (SEO e sitemap) | `astro.config.mjs` e `public/robots.txt` |

Procure por `[PREENCHER]` para achar todos os dados provisórios.

Seções que só aparecem quando há dados reais: números (`stats` com `value`), bancos parceiros (`banks`) e depoimentos (`testimonials`). Não publique depoimentos ou números inventados.

## Publicar na Vercel

1. Vercel → **Add New → Project** → importe este repositório.
2. O preset **Astro** é detectado sozinho (build `npm run build`, saída `dist`). Clique em **Deploy**.
3. **Settings → Domains**: adicione o domínio e configure o DNS como a Vercel indicar.
4. Atualize `site` em `astro.config.mjs` e o `Sitemap` em `public/robots.txt` com o domínio final.

Cada `git push` na branch `main` publica automaticamente.

## Pendências antes de divulgar

- [ ] Dados reais em `src/config/site.ts`
- [x] Logo definitivo
- [x] Imagem de compartilhamento `public/og.png` (1200×630)
- [ ] Revisão jurídica da Política de Privacidade e dos Termos de Uso
- [ ] Confirmar com os bancos parceiros o texto de identificação de correspondente exigido por cada um
