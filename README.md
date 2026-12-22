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

- `src/data/projects.ts`: projetos e status da timeline. O widget da página inicial usa a mesma lista.
- `src/data/site.ts`: nome, redes, vídeo, textos, descrição e endereço usados no SEO.
- `src/lib/share-card.tsx`: imagem que aparece ao compartilhar o link no WhatsApp e nas redes.
- `src/app/page.tsx`: cards da página inicial.
- `src/components/project-art.tsx`: ilustrações dos cards.
- `src/app/actions.ts`: inscrição na newsletter, ainda sem serviço de envio.

Textos entre `[colchetes]` são espaços à espera do conteúdo real.
