# Documentación de Zidigo

Sitio Docusaurus 3 con la guía de integración **OAuth 2.1 / OpenID Connect** del servidor de identidad Zidigo.

## Requisitos

- Node 20+ (el repo fija **22.17.1** en `.nvmrc`)
- npm

## Desarrollo local

```bash
npm install
npm start
```

El servidor queda en http://localhost:3000/ (no abre el navegador solo).

## Build

```bash
npm run build
npm run serve
```

`npm run build` es la comprobación de corrección: falla con links rotos y errores de Markdown/MDX.

## Contenido

- El contenido vive en `docs/`.
- La barra lateral se genera sola (`sidebars.js` + `_category_.json` + frontmatter).
- Nueva sección: carpeta + `_category_.json` + `index.md`.
- Imágenes: `static/img/...`, referenciadas como `/img/...`.

## Deploy

Ver [DEPLOY.md](DEPLOY.md).
