---
title: "Client credentials"
sidebar_label: "Client credentials"
sidebar_position: 5
---

Grant para **máquinas**: mailer, jobs, sync. No hay usuario, no hay redirect URI, no hay PKCE.

El cliente se crea en admin como tipo **machine**:

- `token_endpoint_auth_method`: `client_secret_basic`
- `grant_types`: solo `client_credentials`
- Secret `cs_…` mostrado una vez

## Pedir token

```http
POST /api/auth/oauth2/token
Origin: https://zidigo.com
Authorization: Basic BASE64(mailer:cs_…)
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials
&scope=users:read
&resource=https://api.zidigo.com
```

`resource` otra vez decide JWT vs opaco. Para llamar APIs de otros servicios, pida el resource vinculado.

## Qué hay en el token

- **No** hay `role` ni `org_id`.
- Identidad = `client_id` / `azp`.
- `sub` puede faltar o repetir el client id; no lo trate como usuario.

:::info Estado actual
La [API de usuarios](/api-usuarios) de Zidigo **solo acepta tokens opacos** (hash in-process). Un JWT de `client_credentials` es el contrato del SPEC, no el del código. Hasta que eso se cierre, un worker que hable con `/api/auth/users` debe obtener un access **opaco** (sin `resource`, o aceptando que esa API no verifica JWKS).
:::
