---
title: "Scopes"
sidebar_label: "Scopes"
sidebar_position: 7
---

Hay un catálogo global y un **allowlist por cliente**. El token solo puede llevar scopes que el cliente tiene concedidos y que la petición pidió.

## Catálogo

OIDC:

- `openid` — ID token
- `profile` — nombre / foto en UserInfo
- `email` — correo en UserInfo
- `offline_access` — refresh token

API (`API_SCOPES`):

| Scope | Intención |
| --- | --- |
| `erp:read` / `erp:write` | APIs del ERP (grueso) |
| `crm:read` / `crm:write` | CRM |
| `users:read` / `users:write` / `users:admin` | [API de usuarios](/api-usuarios) de Zidigo |

Los permisos finos (quién factura, quién toca planilla) **no** van en el token. Viven en Báculo. Meter el catálogo de roles Zauru en el JWT está diferido a propósito: el token se inflaría y habría que reemitirlo en cada cambio de ACL.

## Cómo pedirlos

```
scope=openid profile email offline_access erp:read
```

Espacio-separados. Si pide uno que el cliente no tiene, el AS no se lo inventa (puede reducir o rechazar según la librería). Trate el `scope` de la respuesta de token como la verdad.

## Client credentials

Los scopes de máquina se configuran aparte (`clientCredentialsScopes` en el alta). Un mailer típico: `users:read users:write` sin `openid`.
