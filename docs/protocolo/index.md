---
title: "OAuth 2.1 y OpenID Connect"
sidebar_label: "Resumen"
sidebar_position: 0
---

Zidigo es un authorization server OAuth 2.1 y un OpenID Provider. Los paths son los del estándar (montados bajo `/api/auth`, salvo discovery). **No los renombre** en el cliente.

```mermaid
sequenceDiagram
  participant App as Cliente
  participant User as Navegador
  participant Zidigo as Zidigo
  participant API as ResourceServer
  App->>User: 302 authorize + PKCE S256
  User->>Zidigo: login, org, consentimiento
  Zidigo->>User: 302 redirect_uri?code
  App->>Zidigo: POST token + code_verifier
  Zidigo-->>App: access, refresh, id_token
  App->>API: Authorization Bearer
  API->>Zidigo: JWKS o introspect
```

## En esta sección

- [Endpoints](/protocolo/endpoints)
- [Authorization code](/protocolo/authorization-code)
- [PKCE](/protocolo/pkce)
- [Refresh tokens](/protocolo/refresh)
- [Client credentials](/protocolo/client-credentials)
- [JWT frente a opaco](/protocolo/jwt-vs-opaco)
- [Scopes](/protocolo/scopes)
- [Claims](/protocolo/claims)
- [UserInfo, introspección, revocación y logout](/protocolo/userinfo-introspect-revoke-logout)
- [Redirect URIs](/protocolo/redirect-uris)
- [Errores y rate limits](/protocolo/errores-y-limites)

## Tiempos de vida (hoy)

| Artefacto | TTL |
| --- | --- |
| Authorization code | 10 minutos |
| Access token | 1 hora (3600 s) |
| ID token | 1 hora |
| Refresh token | 30 días |

:::note Después de los ajustes
El análisis de migración recomienda access tokens de **5–15 minutos** para GraphQL y APIs de alto volumen, apoyados en refresh. El código todavía usa 1 hora.
:::
