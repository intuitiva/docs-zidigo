---
title: "API de usuarios"
sidebar_label: "Resumen"
sidebar_position: 0
---

Versión del contrato: **1.0**. Zidigo es el sistema de registro. Las otras apps **no** deberían tener tabla de usuarios propia; cuando mutan un perfil, llaman aquí.

Base: `/api/auth` (mismo handler que OAuth).

```
Authorization: Bearer <access_token>
```

## Endpoints

| Método | Path | Scope | Propósito |
| --- | --- | --- | --- |
| `GET` | `/api/auth/users/:id` | `users:read` | Un usuario |
| `GET` | `/api/auth/users` | `users:read` | Búsqueda (`q`, `limit`, `offset`) |
| `POST` | `/api/auth/users/:id/profile` | `users:write` | Perfil allowlist |
| `POST` | `/api/auth/users/:id/disable` | `users:admin` | Deshabilitar sin borrar |
| `GET` | `/api/auth/users/:id/audit` | `users:admin` | Auditoría de esa persona |

**No hay** `POST /users`. Las cuentas se crean por [invitación](/introduccion). Detalle de auth: [autenticación de la API](/api-usuarios/autenticacion). Campos y errores: [endpoints](/api-usuarios/endpoints).

Toda mutación escribe auditoría con el client_id, el usuario objetivo y los **nombres** de campos (nunca valores).
