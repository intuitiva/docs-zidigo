---
title: "Errores y rate limits"
sidebar_label: "Errores y límites"
sidebar_position: 11
---

## Errores que verá al integrar

| Síntoma | Causa habitual |
| --- | --- |
| `invalid_target` | `resource` no registrado o cliente no vinculado |
| `MISSING_OR_NULL_ORIGIN` | POST a `/api/auth/*` sin header `Origin` |
| Consent / continue 4xx críptico | Se re-encodeó `oauth_query` (`+` → espacio) |
| Redirect mismatch | URI no idéntico (slash, case, http vs https) |
| Token 4xx tras PKCE | `code_verifier` distinto del challenge, o code reutilizado |
| Refresh 4xx | Token ya rotado; la familia puede estar revocada |
| Discovery 404 en `/` | `AUTH_ISSUER` ≠ origen público |
| User API 401 con JWT | Esa API **solo** valida opacos hoy |
| User API 403 | Scope insuficiente (`users:read` en un write) |
| `invalid_client` | Secret mal copiado (falta `cs_`) o cliente público enviando Basic |

Los códigos de protocolo siguen RFC 6749 (`invalid_grant`, `invalid_request`, `unauthorized_client`, …). Loguee el body JSON; no reintente un `code` usado.

## Rate limits

Globales de better-auth: 100 peticiones / 10 s, en SQLite.

OAuth (por encima del default de 20/min del token endpoint, que **no** se dejó):

| Endpoint | Ventana | Máximo |
| --- | --- | --- |
| token | 60 s | 600 |
| introspect | 60 s | 1200 |
| authorize | 60 s | 120 |
| userinfo | 60 s | 600 |
| revoke | 60 s | 120 |

Diseñe retries con backoff. Un job que introspecta cada request de usuario puede acercarse al tope de introspect; prefiera JWT + JWKS en APIs calientes.

`TRUSTED_ORIGINS` limita qué `Origin` se aceptan. Producción: `https://zidigo.com`. Un cliente servidor debe enviar ese Origin (el del **issuer**), no el de su propia app, en los POST al AS.
