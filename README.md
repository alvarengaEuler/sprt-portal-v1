# Site de Euler Alvarenga

Site pessoal sobre SaaS, IA e apps, feito com Next.js 16, React 19 e Tailwind CSS 4.
A versão anterior está na branch `site-antigo`.

## Rodar

Requer Node.js 22, a mesma versão pedida à Vercel em `package.json`.

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

## Onde editar

- `src/data/projects.ts`: projetos e status da timeline, em português e inglês. O widget da página inicial usa a mesma lista.
- `src/data/site.ts`: endereço do site, redes sociais, vídeo e textos. Uma rede sem `href` aparece apagada.
- `src/i18n/index.ts`: textos da interface e do SEO nos dois idiomas.
- `src/components/home-page.tsx`: cards da página inicial.
- `src/components/project-art.tsx`: ilustrações dos cards.
- `src/lib/share-card.tsx`: imagem que aparece ao compartilhar o link no WhatsApp e nas redes.
- `src/app/actions.ts`: inscrição na newsletter, ainda sem serviço de envio.

O português fica em `/` e `/projetos`, e o inglês em `/en` e `/en/projects`.

Textos entre `[colchetes]` são espaços à espera do conteúdo real.
