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
- `/admin`: redes sociais, vídeo, cards de projetos e textos da página inicial, direto no site. Veja a seção abaixo.
- `src/data/content.ts`: valores iniciais desses mesmos itens, usados até a primeira vez que você salvar no painel.
- `src/data/site.ts`: nome e endereço do site.
- `src/i18n/index.ts`: textos da interface e do SEO nos dois idiomas.
- `src/components/project-art.tsx`: ilustrações dos cards.
- `src/lib/share-card.tsx`: imagem que aparece ao compartilhar o link no WhatsApp e nas redes.
- `src/app/actions.ts`: inscrição na newsletter, ainda sem serviço de envio.

## Área privada

O painel fica em `/admin` e só abre depois de configurar um banco de dados e uma senha na Vercel:

1. No projeto, abra **Storage**, crie um banco **Upstash for Redis** e conecte ao projeto. As variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` são criadas sozinhas.
2. Em **Settings > Environment Variables**, crie `ADMIN_PASSWORD` com pelo menos 12 caracteres, para Production e Preview.
3. Publique de novo (**Redeploy**).

A sessão dura 7 dias. Trocar `ADMIN_PASSWORD` e publicar de novo encerra todas as sessões. Depois de 8 tentativas de senha, o endereço de IP espera 15 minutos.

Se a versão de teste e a de produção usam o mesmo banco, salvar em uma muda o conteúdo das duas. A outra mostra a mudança em cerca de uma hora.

Para usar o painel no computador, coloque as três variáveis em `.env.local`, que não vai para o Git.

O português fica em `/` e `/projetos`, e o inglês em `/en` e `/en/projects`.

Textos entre `[colchetes]` são espaços à espera do conteúdo real.
