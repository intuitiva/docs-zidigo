---
title: "Endpoints y campos"
sidebar_label: "Endpoints"
sidebar_position: 2
---

## Listado

`GET /api/auth/users?q=&limit=&offset=`

`limit` 1–100. `q` busca en el servidor (implementación actual: filtro de listado).

## Perfil escribible

Allowlist con zod. Nunca se hace spread del body.

| Campo | Tipo |
| --- | --- |
| `name` | string 1–200 |
| `locale` | `es` \| `en` |
| `image` | URL o `null` |

**No** escribibles: `email`, `emailVerified`, `role`, lockout, credenciales, bans. El correo cambia por el flujo de verificación del usuario. El rol `admin`/`user` solo se cambia en SQLite.

## Disable

`POST /api/auth/users/:id/disable` — no borra la fila. Scope `users:admin`.

## Errores

| HTTP | Cuándo |
| --- | --- |
| 401 | Bearer faltante o token opaco inválido |
| 403 | Scope insuficiente |
| 404 | Usuario desconocido |

Un token con solo `users:read` debe recibir 403 en write y disable (hay test de regresión).
