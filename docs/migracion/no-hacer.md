---
title: "Lo que no se porta"
sidebar_label: "Anti-patrones"
sidebar_position: 5
---

No traduzca el sistema viejo línea a línea.

| En cirio-oauth / webapps | En Zidigo |
| --- | --- |
| Implicit grant | No existe |
| Password grant (ROPC) | No existe |
| Code como Bearer | Prohibido |
| `api_key` compartida entre webapps | Un cliente (y secret) por app; JWT de corta vida |
| `uid` entero igual en login y ERP | `sub` string; Báculo mapea `zidigo_sub` |
| Discovery inventada / URLs hardcodeadas | Solo discovery |
| Tokens que no caducan | Access 1 h (luego minutos); refresh 30 d con rotación |
| Sin PKCE | PKCE S256 siempre |
| Registro en el ERP que “avisa” al login | Invitación en Zidigo |
| Confiar en que logout borra todo | Revocación explícita + TTL; back-channel pendiente |
| RS256 asumido | EdDSA / Ed25519 |

Tampoco: self-service signup, DCR, Redis/Postgres “porque OAuth”, passkey-only, meter el ACL de Zauru entero en el JWT.
