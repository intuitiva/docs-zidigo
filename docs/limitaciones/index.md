---
title: "Limitaciones y roadmap"
sidebar_label: "Hoy vs después"
sidebar_position: 0
---

El protocolo de integración ya es usable. Esto es lo que **aún no** está, para no diseñar contra un futuro imaginario.

## Ya está (no lo traten como gap)

- Authorization code + PKCE S256
- Refresh con rotación y revocación de familia
- Client credentials
- Discovery en la raíz, JWKS EdDSA
- Introspect, revoke, RP-initiated logout
- Org picker + `org_id` / `org_role` en access token
- Consent query firmada byte a byte (fix `b9aed08`)
- better-auth **1.7.1** estable
- Sign-out de Zidigo revoca tokens de esa sesión
- User API (opacos) e invitaciones

Los documentos `zidigo/docs/analisis/02` que aún listan B1–B4 como bloqueantes están **desactualizados**.

## Abierto en Zidigo (código)

| ID | Qué falta | Impacto para integradores |
| --- | --- | --- |
| I6 | User API no acepta JWT | Workers deben usar opacos contra `/users` |
| I7 | Sin UI cliente↔resource | Sin vínculo no hay JWT `aud` |
| I8 | `/account/apps` no revoca | El usuario no corta un cliente desde la UI |
| I3 | Solo EdDSA, no RS256 dual | Báculo debe verificar Ed25519 |
| I4 / I5 | UI de passkey/2FA incompleta; login siempre password | No dependan de passkey en el authorize todavía |
| — | `/login/code` y `/login/link` tiran a `/account` y **pierden** el return URL del authorize | No ofrezcan esos métodos a mitad de un OAuth |
| — | Sin admin de organizaciones | Orgs por SQL / sync futuro |
| — | Sin `legacy_user_id` ni import de hashes | Cutover de cuentas no está listo |
| — | Sin OIDF conformance suite archivada | Protocolo cubierto por tests propios |

## Ecosistema (fuera de este repo)

- Báculo y webapps **no integrados**
- Dual-run JWT + `api_key`
- `@zauru-sdk` que intercambie el code
- Logout back-channel a ~40 apps
- Social login / Google Workspace / Entra / Okta (`sso` plugin no instalado)
- Step-up (`acr_values`) para pagos grandes
- TTL de access token a 5–15 min

## Fuera de alcance a propósito

Implicit, ROPC, DCR, SAML (salvo que un cliente grande lo exija vía plugin `sso`), autoservicio de signup, passkey-only, horizontal scaling, Postgres/Redis.

Cuando algo de esta lista aterrice, actualice la admonition `Estado actual` de la página correspondiente — no esta tabla sola.
