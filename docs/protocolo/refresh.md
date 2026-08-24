---
title: "Refresh tokens"
sidebar_label: "Refresh"
sidebar_position: 4
---

Pida el scope `offline_access` en el authorize. Sin él no hay refresh token.

TTL: **30 días**. Cada uso **rota**: la respuesta trae un refresh nuevo e invalida el anterior.

## Renovar

```http
POST /api/auth/oauth2/token
Origin: https://zidigo.com
Authorization: Basic BASE64(client_id:cs_…)
Content-Type: application/x-www-form-urlencoded

grant_type=refresh_token
&refresh_token=rt_…
```

Guarde el `refresh_token` nuevo y borre el viejo.

## Reutilización = robo

`refreshTokenReuseInterval` es 0. Si llega un refresh **ya consumido**, Zidigo trata eso como dos poseedores (el legítimo y un ladrón) y **revoca toda la familia**. El sucesor tampoco sirve: hay que volver a authorize.

```mermaid
graph LR
  RT1["Refresh 1"] -->|"usar"| AT1["Access + Refresh 2"]
  RT1 -->|"reutilizar Refresh 1"| REVOKE["Revocar la familia"]
```

## Relación con el logout

Cerrar la sesión de Zidigo (cookie) **sí revoca** access y refresh ligados a esa sesión (hook `session.delete.after`). Aun así, no diseñe como si un access JWT de 1 hora muriera al instante en cada resource server: la revocación inmediata se ve con [introspección](/protocolo/userinfo-introspect-revoke-logout) o, en JWT, esperando `exp` salvo que el RS consulte introspect.

Revocar explícitamente: `POST /api/auth/oauth2/revoke` con el refresh. Eso también mata el access del mismo grant.
