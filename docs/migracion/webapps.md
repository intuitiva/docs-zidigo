---
title: "Webapps"
sidebar_label: "Webapps"
sidebar_position: 4
---

Las ~40 apps Remix/React Router (vía `@zauru-sdk` o copias del patrón) hacen esto hoy:

1. Redirect a cirio-oauth.
2. Reciben `code`.
3. **No** llaman a `/token`.
4. Mandan el `code` como Bearer a `/api/userinfo`.
5. Hablan con Báculo con `api_key` compartida e inmortal.

Eso **no funciona** contra Zidigo y no se va a implementar un modo compat.

## Destino

- Cliente confidencial (si tienen backend) o público (si son SPA puras).
- PKCE + `POST /token` en el **servidor**.
- Cookie de sesión de la webapp. Access token corto.
- APIs de Báculo con JWT (`aud` del ERP) o, durante dual-run, `api_key` deprecada.
- SDK nuevo que **intercambia el code**. El SDK actual no es un cliente OIDC.

Logout coordinado entre 40 apps no existe hoy ni en Zidigo (solo RP-initiated). Hasta back-channel: TTL corto.
