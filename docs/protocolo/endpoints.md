---
title: "Endpoints"
sidebar_label: "Endpoints"
sidebar_position: 1
---

Todas las URLs de protocolo salen de [discovery](/introduccion/entornos). Esta tabla es la forma actual en código (better-auth + `oauthProvider`).

## Públicos (para clientes)

| Método | Path | Estándar |
| --- | --- | --- |
| `GET` | `/.well-known/openid-configuration` | OIDC Discovery |
| `GET` | `/.well-known/oauth-authorization-server` | RFC 8414 |
| `GET` / `POST` | `/api/auth/oauth2/authorize` | OAuth 2.1 — solo `response_type=code` |
| `POST` | `/api/auth/oauth2/token` | `authorization_code`, `refresh_token`, `client_credentials` |
| `GET` | `/api/auth/oauth2/userinfo` | OIDC Core |
| `GET` | `/api/auth/jwks` | RFC 7517 (OKP / Ed25519) |
| `POST` | `/api/auth/oauth2/introspect` | RFC 7662 |
| `POST` | `/api/auth/oauth2/revoke` | RFC 7009 |
| `GET` | `/api/auth/oauth2/end-session` | OIDC RP-Initiated Logout |

## Internos del flujo de UI (no los llame desde un RP)

El consentimiento y el picker de organización viven en páginas de Zidigo. El proveedor firma la query; esas páginas reenvían `oauth_query` **byte a byte**.

| Método | Path | Uso |
| --- | --- | --- |
| `POST` | `/api/auth/oauth2/consent` | `{ accept, oauth_query }` |
| `POST` | `/api/auth/oauth2/continue` | Sigue el authorize tras elegir org (`postLogin: true`) |
| `POST` | `/api/auth/organization/set-active` | Fija `activeOrganizationId` |

:::danger No decodifique la query firmada
La firma es base64 y suele contener `+`. `URLSearchParams` convierte `+` en espacio y rompe el HMAC. Pase el query string crudo.
:::

## Admin (sesión de administrador de Zidigo)

CRUD de clientes y resources: `/api/auth/oauth2/create-client`, `update-client`, `delete-client`, `client/rotate-secret`, `get-client(s)`, consents, y `/api/auth/admin/oauth2/resources`. No son API de integración para Báculo.

## Catch-all

Cualquier otra ruta de better-auth cuelga de `/api/auth/*` (`app/routes/api.auth.ts`). Las apps **no** deben usar la cookie de sesión de Zidigo; usan tokens OAuth.
