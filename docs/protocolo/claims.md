---
title: "Claims"
sidebar_label: "Claims"
sidebar_position: 8
---

Claims estándar (`iss`, `sub`, `aud`, `exp`, `iat`, `scope`, …) los pone la librería. Los custom salen de `app/lib/claims.server.ts`.

## Access token (grant con usuario)

| Claim | Significado |
| --- | --- |
| `sub` | ID de usuario en Zidigo (string, **no** el entero viejo de Báculo) |
| `role` | `user` o `admin` de Zidigo (rol del IdP, no del ERP) |
| `locale` | `es` o `en` |
| `org_id` | Organización elegida en el authorize, si hay membresía |
| `org_role` | `owner` / `admin` / `member` en esa org |
| `aud` | Resource pedido (JWT). Ausente o distinto en opacos |
| `azp` / `client_id` | Cliente que obtuvo el token |

Sin organización, `org_id` y `org_role` **no** están. Cambiar de empresa = nuevo authorize, tokens nuevos. El ID token **no** copia org.

## ID token

Solo identidad: `role`, `locale`, más claims OIDC según scopes (`sub`, `email`, …). Sirve para saber **quién** acabó de entrar, no para autorizar llamadas a APIs.

## UserInfo

Misma base que el ID token. Si el access token presentado es JWT y trae `org_id` / `org_role`, UserInfo los **espeja**. Así un RS que resuelve identidad por UserInfo ve el mismo tenant.

## Client credentials

Sin `role`, sin `org_id`. No hay persona. Identifique al caller por `client_id` / `azp`.

## Lo que no va en el token

- ACL de facturas / inventario / nómina
- `legacy_user_id` (campo **aún no existe**; es parte de la migración)
- Emails de otros usuarios
- Secretos
