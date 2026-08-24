# Deploy

El sitio se publica en Netlify desde git. La configuración de build está en `netlify.toml`.

## Ajustes de Netlify

| Campo | Valor |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `build` |
| Node | `22` (también en `.nvmrc`) |

Dominio previsto: `docs.zidigo.com`. Push a `main` = producción; PRs = preview deploys.

No hay secretos: es un sitio estático público.

## Search

Este sitio **no** usa Algolia todavía. Cuando el dominio esté en producción, hay que crear un crawler de DocSearch (o un índice propio) y añadir `themeConfig.algolia` en `docusaurus.config.js`.

## Troubleshooting

| Síntoma | Qué revisar |
| --- | --- |
| Build falla en CI | Node 22; `npm run build` en local |
| Links rotos | `onBrokenLinks: "throw"` — el log indica la ruta |
| Sidebar en mal orden | `position` en `_category_.json` o `sidebar_position` en el frontmatter |
| Página vieja después de un rename | Netlify cache / hard refresh; las URLs no llevan trailing slash |
